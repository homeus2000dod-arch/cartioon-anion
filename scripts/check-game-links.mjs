import fs from "node:fs/promises";

const INPUT = new URL("../playkovo-games.json", import.meta.url);
const OUTPUT_DIR = new URL("../game-check-reports/", import.meta.url);
const TIMEOUT_MS = 18000;
const CONCURRENCY = 8;

function getGameUrl(game) {
  return game.embed || game.url || "";
}
function getImageUrl(game) {
  return game.coverImage || game.iconImage || game.image || "";
}
function classify(status, body, headers) {
  const text = (body || "").toLowerCase();
  if (/embedding unavailable|embedding is unavailable|cannot be embedded/.test(text)) {
    return "embedding_unavailable";
  }
  if (status < 200 || status >= 400) return "http_error";
  const csp = headers.get("content-security-policy") || "";
  const xfo = (headers.get("x-frame-options") || "").toLowerCase();
  if (/frame-ancestors\s+[^;]*('none'|'self')/i.test(csp) || ["deny", "sameorigin"].includes(xfo)) {
    return "frame_may_be_blocked";
  }
  return "reachable_check_embed_manually";
}

async function checkUrl(url, kind) {
  if (!url) return { kind, url: "", result: "missing_url" };
  let parsed;
  try {
    parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported protocol");
  } catch {
    return { kind, url, result: "invalid_url" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = Date.now();
  try {
    const response = await fetch(parsed, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "CARTIOON-ANION-Link-Checker/1.0", "range": "bytes=0-524287" }
    });
    let body = "";
    if (kind === "game") {
      try {
        const reader = response.body?.getReader();
        if (reader) {
          const { value } = await reader.read();
          if (value) body = new TextDecoder().decode(value);
          await reader.cancel();
        }
      } catch {}
    } else {
      await response.body?.cancel().catch(() => {});
    }
    return {
      kind,
      url,
      finalUrl: response.url,
      status: response.status,
      contentType: response.headers.get("content-type") || "",
      result: kind === "image"
        ? (response.ok && (response.headers.get("content-type") || "").startsWith("image/") ? "image_reachable" : response.ok ? "not_an_image_response" : "http_error")
        : classify(response.status, body, response.headers),
      framePolicy: {
        xFrameOptions: response.headers.get("x-frame-options") || "",
        contentSecurityPolicy: response.headers.get("content-security-policy") || ""
      },
      checkedInMs: Date.now() - started
    };
  } catch (error) {
    return {
      kind, url,
      result: error.name === "AbortError" ? "timeout" : "network_or_fetch_error",
      error: String(error.message || error),
      checkedInMs: Date.now() - started
    };
  } finally {
    clearTimeout(timer);
  }
}

async function mapLimit(items, limit, worker) {
  const output = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      output[index] = await worker(items[index], index);
    }
  }));
  return output;
}

const catalog = JSON.parse(await fs.readFile(INPUT, "utf8"));
if (!Array.isArray(catalog.games)) throw new Error("playkovo-games.json does not contain a games array");

const games = catalog.games;
const checked = await mapLimit(games, CONCURRENCY, async (game, index) => {
  const gameUrl = getGameUrl(game);
  const imageUrl = getImageUrl(game);
  const [gameCheck, imageCheck] = await Promise.all([
    checkUrl(gameUrl, "game"),
    checkUrl(imageUrl, "image")
  ]);
  return {
    index: index + 1,
    id: game.id || "",
    title: game.title || "Untitled",
    provider: game.provider || "",
    game: gameCheck,
    image: imageCheck
  };
});

const counts = {};
for (const item of checked) {
  counts[item.game.result] = (counts[item.game.result] || 0) + 1;
}
const imageCounts = {};
for (const item of checked) {
  imageCounts[item.image.result] = (imageCounts[item.image.result] || 0) + 1;
}
const report = {
  generatedAt: new Date().toISOString(),
  totalGames: games.length,
  note: "HTTP reachability and response-header check only. A reachable URL is not proof that gameplay works inside an iframe.",
  gameResultCounts: counts,
  imageResultCounts: imageCounts,
  games: checked
};

await fs.mkdir(OUTPUT_DIR, { recursive: true });
await fs.writeFile(new URL("latest.json", OUTPUT_DIR), JSON.stringify(report, null, 2));
const lines = [
  "# CARTIOON ANION — Game link check",
  "",
  `- Checked at: ${report.generatedAt}`,
  `- Games in catalog: **${games.length}**`,
  "- Scope: game URL response + image URL response + common iframe-blocking headers.",
  "- Important: this does not prove that a game is playable; open each reachable game in the site to confirm gameplay.",
  "",
  "## Game URL results",
  "",
  "| Result | Count |",
  "|---|---:|",
  ...Object.entries(counts).map(([key, value]) => `| ${key} | ${value} |`),
  "",
  "## Image URL results",
  "",
  "| Result | Count |",
  "|---|---:|",
  ...Object.entries(imageCounts).map(([key, value]) => `| ${key} | ${value} |`),
  "",
  "## Items needing attention",
  "",
  "| # | Game | URL result | Image result | URL |",
  "|---:|---|---|---|---|",
  ...checked.filter(x => !["reachable_check_embed_manually"].includes(x.game.result) || x.image.result !== "image_reachable")
    .map(x => `| ${x.index} | ${String(x.title).replaceAll("|", "\\|")} | ${x.game.result} | ${x.image.result} | ${x.game.url || "—"} |`),
  "",
  "Full machine-readable results are saved as `game-check-reports/latest.json`."
];
const summary = lines.join("\n");
await fs.writeFile(new URL("latest.md", OUTPUT_DIR), summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}
console.log(JSON.stringify({ totalGames: games.length, gameResultCounts: counts, imageResultCounts: imageCounts }, null, 2));
