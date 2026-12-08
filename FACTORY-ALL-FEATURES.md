# CARTIOON-ANUON — Factory: All Saved Features

This branch is an isolated staging workspace. Do not switch GitHub Pages to this branch until the preview has been reviewed and approved.

## Current baseline discovered in main
- Separate anime, cartoon, movie, series, and AniOn game routes already exist.
- The Recently added strip already filters custom entries to the last 72 hours and hides them from that strip without deleting them from the library.
- The owner add-content dialog exists, but entries and settings are stored in the visitor's local browser. They are not a shared production catalogue.
- Poster cards already use a cover-first / hover-title treatment.
- There is no verified episode media catalogue, episode-by-episode opening timestamps, subtitle transcript, dubbed audio track, or content moderation timeline.

## Saved feature package

### 1. Seasonal identity decorations
- Add subtle, respectful seasonal decorations beside the brand (Ramadan/Eid and other suitable occasions).
- Keep the base logo and layout unchanged.
- Use a small, reviewed seasonal configuration; do not insert religious calligraphy or imagery automatically without an approved asset.

### 2. Clear content libraries
- Preserve separate Anime, Cartoon, Movies, Series, and AniOn Games sections.
- Keep games as browser-compatible game entries/links; keep video works as licensed embeds or hosted media links.
- Avoid committing large video files to this GitHub repository.

### 3. Recently added
- Preserve the existing 72-hour strip behavior.
- New entries should sort newest first and disappear from this strip after 72 hours without being deleted from the catalogue.
- Production-wide visibility requires a shared catalogue/backend; localStorage alone only affects one browser.

### 4. Cover cards and weekly labels
- Preserve the existing cover-first / hover-title card style.
- Add a weekly-episode label only when an owner explicitly marks a series as weekly/ongoing; never infer release status.
- Completed series must not display the weekly label.

### 5. Anime hero carousel
- Add a responsive, accessible banner slider with approved artwork, manual arrows, and timed rotation.
- Banner links should open the matching anime page.
- Respect reduced-motion preferences and pause rotation when users interact.

### 6. Mandatory content-purification system
- Default state is ON for every visitor; no visitor-facing disable switch.
- Blur/cover sensitive visual intervals and skip them only when exact episode timestamps are supplied and the media player is controllable.
- Mask specified offensive subtitle phrases after review.
- Dub-audio replacement requires approved replacement audio or licensed voice work. Do not claim to replace a third-party dubbed audio stream without an edited audio track.
- Intro handling requires per-episode opening start/end timestamps. Keep an optional song panel; apply the 90-second cartoon rule only when duration is known.
- Third-party embeds may not expose seek/skip controls. For those sources, purification cannot be guaranteed; prefer media under the site's control.
- Maintain an episode moderation manifest with source, timestamp ranges, reviewed subtitle substitutions, intro duration, and reviewer status.

### 7. Easy content administration
- Move from browser-only localStorage additions to a shared, authenticated catalogue/storage service before claiming that owner additions appear for all visitors.
- Keep source URLs rights-compliant and validate media before publishing.

### 8. Safety and release workflow
- Develop and test in this factory branch.
- Keep main and the live site unchanged during development.
- Test mobile/desktop, navigation, media controls, keyboard access, and content filtering.
- Merge to main only after the owner approves the factory preview.
- The comic story about the site's journey remains postponed until publishing is complete.

## Release blockers (must be resolved before claiming full completion)
1. Approved seasonal artwork and exact seasonal schedule.
2. Approved banner artwork and destination mapping.
3. Owner-supplied weekly/complete status for each relevant title.
4. Licensed episode media that can be controlled by the site.
5. Per-episode visual, subtitle, audio, and opening-song timestamps/assets.
6. Shared authenticated catalogue and media hosting if changes must appear to all visitors.
