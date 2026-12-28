/* CARTIOON ANION — multilingual interface layer
   Languages: Arabic, English, Japanese, French.
   This translates shared interface copy; titles and user-provided content remain as supplied. */
(() => {
  'use strict';
  const STORAGE_KEY = 'cartioon-language-v1';
  const LANGS = {
    ar: { label: 'العربية', dir: 'rtl' },
    en: {
      'سائق النيون':'Neon Driver',
      'نفق المجرة':'Galaxy Tunnel',
      'طائر الفجر':'Dawn Bird',
      'برج الأحلام':'Dream Tower',
      'أفعى الزمرد':'Emerald Snake',
      'محطم الكريستال':'Crystal Breaker',
      'Big Buck Bunny — الأرنب الكبير':'Big Buck Bunny',
      'Sintel — سينتل':'Sintel',
      'Tears of Steel — دموع من فولاذ':'Tears of Steel', label: 'English', dir: 'ltr' },
    ja: {
      'سائق النيون':'ネオン・ドライバー',
      'نفق المجرة':'ギャラクシートンネル',
      'طائر الفجر':'夜明けの鳥',
      'برج الأحلام':'夢の塔',
      'أفعى الزمرد':'エメラルドスネーク',
      'محطم الكريستال':'クリスタルブレイカー',
      'Big Buck Bunny — الأرنب الكبير':'ビッグ・バック・バニー',
      'Sintel — سينتل':'シンテル',
      'Tears of Steel — دموع من فولاذ':'ティアーズ・オブ・スティール', label: '日本語', dir: 'ltr' },
    fr: {
      'سائق النيون':'Pilote Néon',
      'نفق المجرة':'Tunnel Galactique',
      'طائر الفجر':'Oiseau de l’aube',
      'برج الأحلام':'Tour des rêves',
      'أفعى الزمرد':'Serpent d’émeraude',
      'محطم الكريستال':'Briseur de cristaux',
      'Big Buck Bunny — الأرنب الكبير':'Big Buck Bunny',
      'Sintel — سينتل':'Sintel',
      'Tears of Steel — دموع من فولاذ':'Tears of Steel', label: 'Français', dir: 'ltr' }
  };
  const T = {
    en: {
      'الرئيسية':'Home','الأنمي':'Anime','الكرتون':'Cartoons','الأفلام':'Movies','المسلسلات':'Series','AniOn للألعاب':'AniOn Games',
      '♡ المفضلة':'♡ Favorites','👤 تسجيل دخول':'👤 Sign in','👤 دخول':'👤 Sign in','＋ إضافة':'＋ Add',
      'ابحث في عالمك…':'Search your world…','البحث الذكي':'Smart search','ابحث في الأنمي والكرتون والأفلام والمسلسلات والألعاب من مكان واحد.':'Search anime, cartoons, movies, series, and games in one place.',
      'اكتب اسم ما تبحث عنه…':'Type what you are looking for…','اختصار لوحة المفاتيح: Ctrl + K':'Keyboard shortcut: Ctrl + K',
      'منصة CARTIOON-ANUON':'CARTIOON-ANUON PLATFORM','كل عوالمك المفضلة':'All your favorite worlds','في مكان واحد':'In one place',
      'استكشف الأنمي والكرتون والأفلام والمسلسلات، ثم انتقل إلى عالم الألعاب المستقل AniOn.':'Explore anime, cartoons, movies, and series, then enter the independent AniOn games world.',
      'ابدأ الاستكشاف ←':'Start exploring →','تصفّح حسب عالمك':'Browse by world','الأقسام الرئيسية':'Main sections',
      'كل قسم يفتح صفحة مستقلة بواجهة ومحتوى خاصين به.':'Each section opens its own page and content.',
      'المفضلة':'Favorites','إغلاق':'Close','إبلاغ':'Report','نشر التعليق':'Post comment','اكتب تعليقك هنا…':'Write your comment…',
      'تعليقات الزوار':'Visitor comments','شارك رأيك باحترام، ولا تكتب معلوماتك الشخصية.':'Share respectfully. Do not post personal information.',
      'لا توجد تعليقات بعد. كن أول من يشارك رأيه!':'No comments yet. Be the first to share your thoughts!',
      'كيف كانت تجربتك؟':'How was your experience?','تُحفظ تفاعلاتك على هذا الجهاز حالياً':'Your reactions are currently saved on this device',
      'تم إزالة تقييمك':'Your rating was removed','تم تسجيل تقييمك':'Your rating was recorded',
      'تسجيل الدخول':'Sign in','المتابعة كزائر':'Continue as guest','أهلاً بك في عالمك ✨':'Welcome to your world ✨',
      'سجّل الدخول أو تابع كزائر.':'Sign in or continue as a guest.','أو تابع باستخدام':'Or continue with',
      'أدخل رقمك':'Enter your phone number','اسمك المستعار':'Your nickname','البحث':'Search','بحث سريع Ctrl+K':'Quick search Ctrl+K',
      'لون الموقع':'Theme color','أخضر نيون':'Neon green','أزرق':'Blue','بنفسجي':'Purple','وردي':'Pink','برتقالي':'Orange',
      'إبدأ المغامرة':'Start the adventure','بوابتك إلى عالمٍ آخر':'Your gateway to another world',
      'استعد لاكتشاف عالم CARTIOON-ANUON':'Get ready to explore CARTIOON-ANUON',
      'تجربة علمية تفاعلية · اضغط للبدء':'Interactive science experience · Tap to begin',
      'عالمك الترفيهي، منظّم كما تحب':'Your entertainment world, organized your way',
      'عالم واحد، مغامرات بلا حدود!':'One world, adventures without limits!',
      'الألعاب':'Games','ألعاب الأكشن':'Action games','ألعاب البنات':'Girls’ games','ألعاب ثنائية':'Two-player games',
      'ألعاب جماعية':'Multiplayer games','ألعاب رياضة':'Sports games','ألعاب استيكمان':'Stickman games','ألعاب حماسة':'Adventure games',
      'ألعاب حاسوب':'PC games','ألعاب هاتف':'Mobile games','ألغاز':'Puzzles','مغامرات':'Adventures','سباقات':'Racing',
      'ألعاب 3D':'3D games','ألعاب حضارية':'Civilization games','ألعاب خفيفة':'Casual games',
      'حاسوب':'PC','هاتف':'Mobile','متصفح':'Browser','عالم البنات':'Girls’ world','تحدي لاعبين':'Two-player challenge',
      'تحدي الرياضة':'Sports challenge','ساحة الأكشن':'Action arena','حفلة جماعية':'Party games',
      'تحدي الذاكرة':'Memory challenge','عدّاء السرعة':'Speed runner','سباق السيارات':'Car racing',
      'رحلة عبر الكون 3D':'Journey Through the Universe 3D','ELECTRIC RACING':'ELECTRIC RACING',
      'عالم 3D':'3D World','إمبراطوريات الحضارة':'Civilization Empires',
      'متاحة للجمهور العالمي':'Games for a global audience',
      'المشاهدة المرخصة':'Licensed viewing','المحتوى المرخص':'Licensed content',
      'أضف فقط فيديو تملكه أو لديك ترخيص واضح لعرضه، وتأكد أن الترخيص يسمح بالمشاهدة في الدول المستهدفة.':'Only add videos you own or are clearly licensed to show, and confirm the licence permits viewing in your target countries.',
      'عالم الأنمي':'Anime world','عالم الكرتون':'Cartoon world','أفلام مختارة':'Selected movies','مسلسلات متنوعة':'Series',
      'اكتشف أعمال الأنمي والشخصيات والعوالم الشهيرة':'Discover anime titles, characters, and famous worlds',
      'عالمك، مغامرتك، حكايتك!':'Your world, your adventure, your story!'
    },
    ja: {
      'الرئيسية':'ホーム','الأنمي':'アニメ','الكرتون':'カートゥーン','الأفلام':'映画','المسلسلات':'シリーズ','AniOn للألعاب':'AniOn ゲーム',
      '♡ المفضلة':'♡ お気に入り','👤 تسجيل دخول':'👤 ログイン','👤 دخول':'👤 ログイン','＋ إضافة':'＋ 追加',
      'ابحث في عالمك…':'作品を検索…','البحث الذكي':'スマート検索','ابحث في الأنمي والكرتون والأفلام والمسلسلات والألعاب من مكان واحد.':'アニメ、カートゥーン、映画、シリーズ、ゲームをまとめて検索。',
      'اكتب اسم ما تبحث عنه…':'検索語を入力…','اختصار لوحة المفاتيح: Ctrl + K':'ショートカット: Ctrl + K',
      'منصة CARTIOON-ANUON':'CARTIOON-ANUON プラットフォーム','كل عوالمك المفضلة':'お気に入りの世界を','في مكان واحد':'ひとつの場所に',
      'استكشف الأنمي والكرتون والأفلام والمسلسلات، ثم انتقل إلى عالم الألعاب المستقل AniOn.':'アニメ、カートゥーン、映画、シリーズを楽しみ、AniOnのゲーム世界へ。',
      'ابدأ الاستكشاف ←':'探索を始める ←','تصفّح حسب عالمك':'カテゴリーから探す','الأقسام الرئيسية':'メインカテゴリー',
      'كل قسم يفتح صفحة مستقلة بواجهة ومحتوى خاصين به.':'各カテゴリーには専用ページがあります。',
      'المفضلة':'お気に入り','إغلاق':'閉じる','إبلاغ':'報告','نشر التعليق':'コメントを投稿','اكتب تعليقك هنا…':'コメントを入力…',
      'تعليقات الزوار':'ユーザーコメント','شارك رأيك باحترام، ولا تكتب معلوماتك الشخصية.':'敬意をもって投稿し、個人情報は書かないでください。',
      'لا توجد تعليقات بعد. كن أول من يشارك رأيه!':'まだコメントはありません。最初に投稿しましょう。',
      'كيف كانت تجربتك؟':'体験はいかがでしたか？','تسجيل الدخول':'ログイン','المتابعة كزائر':'ゲストとして続行',
      'أهلاً بك في عالمك ✨':'ようこそ ✨','سجّل الدخول أو تابع كزائر.':'ログインするか、ゲストとして続行してください。',
      'أو تابع باستخدام':'または次の方法で続行','أدخل رقمك':'電話番号を入力','اسمك المستعار':'ニックネーム',
      'لون الموقع':'テーマカラー','أخضر نيون':'ネオングリーン','أزرق':'青','بنفسجي':'紫','وردي':'ピンク','برتقالي':'オレンジ',
      'إبدأ المغامرة':'冒険を始める','بوابتك إلى عالمٍ آخر':'別世界への入り口','استعد لاكتشاف عالم CARTIOON-ANUON':'CARTIOON-ANUONを探索しよう',
      'تجربة علمية تفاعلية · اضغط للبدء':'インタラクティブ体験 · タップして開始','عالمك الترفيهي، منظّم كما تحب':'あなた好みに整理されたエンタメの世界',
      'الألعاب':'ゲーム','ألعاب الأكشن':'アクション','ألعاب البنات':'ガールズゲーム','ألعاب ثنائية':'2人プレイ',
      'ألعاب جماعية':'マルチプレイヤー','ألعاب رياضة':'スポーツ','ألعاب استيكمان':'棒人間ゲーム','ألعاب حماسة':'アドベンチャー',
      'ألعاب حاسوب':'PCゲーム','ألعاب هاتف':'モバイルゲーム','ألغاز':'パズル','مغامرات':'冒険','سباقات':'レース',
      'ألعاب 3D':'3Dゲーム','ألعاب حضارية':'文明ゲーム','ألعاب خفيفة':'カジュアルゲーム','حاسوب':'PC','هاتف':'モバイル','متصفح':'ブラウザー',
      'عالم البنات':'ガールズワールド','تحدي لاعبين':'2人対戦','تحدي الرياضة':'スポーツチャレンジ','ساحة الأكشن':'アクションアリーナ',
      'حفلة جماعية':'パーティーゲーム','تحدي الذاكرة':'記憶力チャレンジ','عدّاء السرعة':'スピードランナー','سباق السيارات':'カーレース',
      'رحلة عبر الكون 3D':'宇宙の旅 3D','عالم 3D':'3Dワールド','إمبراطوريات الحضارة':'文明帝国',
      'متاحة للجمهور العالمي':'世界中のプレイヤー向け','المشاهدة المرخصة':'ライセンス視聴',
      'المحتوى المرخص':'ライセンス済みコンテンツ','عالم الأنمي':'アニメの世界','عالم الكرتون':'カートゥーンの世界',
      'أفلام مختارة':'おすすめ映画','مسلسلات متنوعة':'シリーズ'
    },
    fr: {
      'الرئيسية':'Accueil','الأنمي':'Anime','الكرتون':'Dessins animés','الأفلام':'Films','المسلسلات':'Séries','AniOn للألعاب':'Jeux AniOn',
      '♡ المفضلة':'♡ Favoris','👤 تسجيل دخول':'👤 Connexion','👤 دخول':'👤 Connexion','＋ إضافة':'＋ Ajouter',
      'ابحث في عالمك…':'Rechercher…','البحث الذكي':'Recherche intelligente','ابحث في الأنمي والكرتون والأفلام والمسلسلات والألعاب من مكان واحد.':'Recherchez des animes, dessins animés, films, séries et jeux au même endroit.',
      'اكتب اسم ما تبحث عنه…':'Saisissez votre recherche…','اختصار لوحة المفاتيح: Ctrl + K':'Raccourci clavier : Ctrl + K',
      'منصة CARTIOON-ANUON':'PLATEFORME CARTIOON-ANUON','كل عوالمك المفضلة':'Tous vos univers préférés','في مكان واحد':'au même endroit',
      'استكشف الأنمي والكرتون والأفلام والمسلسلات، ثم انتقل إلى عالم الألعاب المستقل AniOn.':'Explorez les animes, dessins animés, films et séries, puis découvrez les jeux AniOn.',
      'ابدأ الاستكشاف ←':'Commencer l’exploration →','تصفّح حسب عالمك':'Parcourir par univers','الأقسام الرئيسية':'Rubriques principales',
      'كل قسم يفتح صفحة مستقلة بواجهة ومحتوى خاصين به.':'Chaque rubrique possède sa propre page et son contenu.',
      'المفضلة':'Favoris','إغلاق':'Fermer','إبلاغ':'Signaler','نشر التعليق':'Publier le commentaire','اكتب تعليقك هنا…':'Écrivez votre commentaire…',
      'تعليقات الزوار':'Commentaires des visiteurs','شارك رأيك باحترام، ولا تكتب معلوماتك الشخصية.':'Partagez votre avis avec respect. Ne publiez pas de données personnelles.',
      'لا توجد تعليقات بعد. كن أول من يشارك رأيه!':'Aucun commentaire. Soyez le premier à participer !',
      'كيف كانت تجربتك؟':'Comment était votre expérience ?','تسجيل الدخول':'Connexion','المتابعة كزائر':'Continuer en invité',
      'أهلاً بك في عالمك ✨':'Bienvenue dans votre univers ✨','سجّل الدخول أو تابع كزائر.':'Connectez-vous ou continuez en invité.',
      'أو تابع باستخدام':'Ou continuer avec','أدخل رقمك':'Saisissez votre numéro','اسمك المستعار':'Votre pseudonyme',
      'لون الموقع':'Couleur du thème','أخضر نيون':'Vert néon','أزرق':'Bleu','بنفسجي':'Violet','وردي':'Rose','برتقالي':'Orange',
      'إبدأ المغامرة':'Commencer l’aventure','بوابتك إلى عالمٍ آخر':'Votre portail vers un autre monde','استعد لاكتشاف عالم CARTIOON-ANUON':'Préparez-vous à découvrir CARTIOON-ANUON',
      'تجربة علمية تفاعلية · اضغط للبدء':'Expérience interactive · Cliquez pour commencer','عالمك الترفيهي، منظّم كما تحب':'Votre univers de divertissement, organisé comme vous l’aimez',
      'الألعاب':'Jeux','ألعاب الأكشن':'Jeux d’action','ألعاب البنات':'Jeux pour filles','ألعاب ثنائية':'Jeux à deux',
      'ألعاب جماعية':'Jeux multijoueurs','ألعاب رياضة':'Jeux de sport','ألعاب استيكمان':'Jeux de bonhomme bâton','ألعاب حماسة':'Aventure',
      'ألعاب حاسوب':'Jeux PC','ألعاب هاتف':'Jeux mobiles','ألغاز':'Énigmes','مغامرات':'Aventures','سباقات':'Courses',
      'ألعاب 3D':'Jeux 3D','ألعاب حضارية':'Jeux de civilisation','ألعاب خفيفة':'Jeux occasionnels','حاسوب':'PC','هاتف':'Mobile','متصفح':'Navigateur',
      'عالم البنات':'Univers des filles','تحدي لاعبين':'Défi à deux','تحدي الرياضة':'Défi sportif','ساحة الأكشن':'Arène d’action',
      'حفلة جماعية':'Jeux de groupe','تحدي الذاكرة':'Défi mémoire','عدّاء السرعة':'Course rapide','سباق السيارات':'Course automobile',
      'رحلة عبر الكون 3D':'Voyage dans l’univers 3D','عالم 3D':'Monde 3D','إمبراطوريات الحضارة':'Empires de civilisation',
      'متاحة للجمهور العالمي':'Jeux pour un public mondial','المشاهدة المرخصة':'Visionnage sous licence',
      'المحتوى المرخص':'Contenu sous licence','عالم الأنمي':'Univers anime','عالم الكرتون':'Univers dessins animés',
      'أفلام مختارة':'Films sélectionnés','مسلسلات متنوعة':'Séries variées'
    }
  };
  Object.assign(T.en, {"المحقق كونان":"Detective Conan","Dragon Ball — دراغون بول":"Dragon Ball","Dragon Ball Z — دراغون بول زد":"Dragon Ball Z","Dragon Ball Super — دراغون بول سوبر":"Dragon Ball Super","Beyblade Burst — بي باتل":"Beyblade Burst","Hunter × Hunter — القناص":"Hunter × Hunter","One Piece — ون بيس":"One Piece","Naruto — ناروتو":"Naruto","Pokémon — بوكيمون":"Pokémon","Avatar: The Last Airbender — أفاتار":"Avatar: The Last Airbender","Ben 10 — بن 10":"Ben 10","SpongeBob SquarePants — سبونج بوب":"SpongeBob SquarePants","Tom and Jerry — توم وجيري":"Tom and Jerry","Sherlock Holmes — شرلوك هولمز":"Sherlock Holmes","Kung Fu Panda — كونغ فو باندا":"Kung Fu Panda","Spider-Man: Into the Spider-Verse":"Spider-Man: Into the Spider-Verse","WALL·E — وال إي":"WALL·E","Howl’s Moving Castle — قلعة هاول":"Howl’s Moving Castle","Elephants Dream — حلم الفيلة":"Elephants Dream","Spring — الربيع":"Spring","Cosmos Laundromat: First Cycle — مغسلة الكون":"Cosmos Laundromat: First Cycle","Glass Half — نصف ممتلئ":"Glass Half","Caminandes: Gran Dillama — مغامرات اللاما 2":"Caminandes: Gran Dillama","Caminandes: Llamigos — مغامرات اللاما 3":"Caminandes: Llamigos","Agent 327: Operation Barbershop — الإعلان القصير للعميل 327":"Agent 327: Operation Barbershop (short teaser)","حلم الفيلة":"Elephants Dream","صقور الفضاء":"Star Hawks","صائد النجوم":"Star Catcher","مبارزة البرق":"Lightning Duel","حرب الأضواء":"Light War","حلبة العمالقة":"Giants Arena","سائق النيون":"Neon Driver","نفق المجرة":"Galaxy Tunnel","طائر الفجر":"Dawn Bird","برج الأحلام":"Dream Tower","أفعى الزمرد":"Emerald Snake","محطم الكريستال":"Crystal Breaker","المشاهدة / المصدر الرسمي ↗":"Official source / watch ↗","مشاهدة من المصدر الرسمي":"Watch from official source","قائمة الحلقات":"Episode list","الحلقة":"Episode","صفحة العمل":"Title details","أضف للمفضلة":"Add to favorites","إزالة من المفضلة":"Remove from favorites","العودة إلى":"Back to","لا يوجد وصف متاح حالياً.":"No description available yet.","لا توجد ألعاب مطابقة.":"No matching games.","لعبة مطابقة البطاقات — تعمل الآن":"Card-matching game — playable now","ادمج الأرقام للوصول إلى 2048":"Merge tiles to reach 2048","تحديات ركض خفيفة":"Light running challenges","ألعاب سباق ومنافسة":"Racing and competition games","عوالم واستكشاف":"Worlds and exploration","استكشف المجرات والكواكب، ابنِ إمبراطوريتك، كوّن التحالفات، وخض المعارك الفضائية في عالم ثلاثي الأبعاد.":"Explore galaxies and planets, build an empire, form alliances, and take part in 3D space battles.","سباقات سيارات ثلاثية الأبعاد — نسخة الويب القابلة للعب داخل AniOn.":"3D car racing — playable web version inside AniOn.","تجارب ثلاثية الأبعاد":"3D experiences","أزياء وتزيين وتصميم":"Fashion, decoration, and design","ألعاب تنافسية لشخصين":"Competitive games for two","رياضات ومنافسات":"Sports and competitions","قتال ومهمات مليئة بالحركة":"Action-packed battles and missions","ألعاب جماعية للأصدقاء":"Group games for friends","ابنِ مدينة قديمة ووسّع حضارتك عبر العصور — نموذج تجريبي ينتظر رابط لعبة مرخصة.":"Build an ancient city and expand your civilization through the ages — demo awaiting a licensed game link.","المشاهدة غير متاحة داخل الموقع حالياً؛ لا يتوفر رابط عرض مرخّص لهذا العنوان.":"Viewing is not currently available on this site; no licensed playback link is available for this title.","افتح صفحة المصدر الرسمي للمعلومات.":"Open the official source page for information.","تقييم":"Review","تعليقات":"Comments","تسجيل الشاشة":"Screen recording","بدء التسجيل":"Start recording","إيقاف":"Stop","ملء الشاشة":"Fullscreen","إعادة اللعبة":"Restart game","الموسيقى":"Music"});
  Object.assign(T.ja, {"المحقق كونان":"名探偵コナン","Dragon Ball — دراغون بول":"ドラゴンボール","Dragon Ball Z — دراغون بول زد":"ドラゴンボールZ","Dragon Ball Super — دراغون بول سوبر":"ドラゴンボール超","Beyblade Burst — بي باتل":"ベイブレードバースト","Hunter × Hunter — القناص":"HUNTER×HUNTER","One Piece — ون بيس":"ONE PIECE","Naruto — ناروتو":"NARUTO","Pokémon — بوكيمون":"ポケモン","Avatar: The Last Airbender — أفاتار":"アバター 伝説の少年アン","Ben 10 — بن 10":"ベン10","SpongeBob SquarePants — سبونج بوب":"スポンジ・ボブ","Tom and Jerry — توم وجيري":"トムとジェリー","Sherlock Holmes — شرلوك هولمز":"シャーロック・ホームズ","Kung Fu Panda — كونغ فو باندا":"カンフー・パンダ","WALL·E — وال إي":"ウォーリー","Howl’s Moving Castle — قلعة هاول":"ハウルの動く城","Elephants Dream — حلم الفيلة":"エレファンツ・ドリーム","Spring — الربيع":"スプリング","Cosmos Laundromat: First Cycle — مغسلة الكون":"コスモス・ランドロマット","Glass Half — نصف ممتلئ":"グラス・ハーフ","Caminandes: Gran Dillama — مغامرات اللاما 2":"カミナンデス：グラン・ディラマ","Caminandes: Llamigos — مغامرات اللاما 3":"カミナンデス：リャミーゴス","صقور الفضاء":"スターホークス","صائد النجوم":"スターキャッチャー","مبارزة البرق":"ライトニング・デュエル","حرب الأضواء":"ライトウォー","حلبة العمالقة":"ジャイアンツ・アリーナ","المشاهدة / المصدر الرسمي ↗":"公式ソース・視聴 ↗","قائمة الحلقات":"エピソード一覧","الحلقة":"エピソード","صفحة العمل":"作品情報","أضف للمفضلة":"お気に入りに追加","إزالة من المفضلة":"お気に入りから削除","لا توجد ألعاب مطابقة.":"一致するゲームはありません。","المشاهدة غير متاحة داخل الموقع حالياً؛ لا يتوفر رابط عرض مرخّص لهذا العنوان.":"この作品のライセンス済み再生リンクは現在ありません。"});
  Object.assign(T.fr, {"المحقق كونان":"Détective Conan","Dragon Ball — دراغون بول":"Dragon Ball","Dragon Ball Z — دراغون بول زد":"Dragon Ball Z","Dragon Ball Super — دراغون بول سوبر":"Dragon Ball Super","Beyblade Burst — بي باتل":"Beyblade Burst","Hunter × Hunter — القناص":"Hunter × Hunter","One Piece — ون بيس":"One Piece","Naruto — ناروتو":"Naruto","Pokémon — بوكيمون":"Pokémon","Avatar: The Last Airbender — أفاتار":"Avatar, le dernier maître de l’air","Ben 10 — بن 10":"Ben 10","SpongeBob SquarePants — سبونج بوب":"Bob l’éponge","Tom and Jerry — توم وجيري":"Tom et Jerry","Sherlock Holmes — شرلوك هولمز":"Sherlock Holmes","Kung Fu Panda — كونغ فو باندا":"Kung Fu Panda","WALL·E — وال إي":"WALL·E","Howl’s Moving Castle — قلعة هاول":"Le Château ambulant","Elephants Dream — حلم الفيلة":"Elephants Dream","Spring — الربيع":"Spring","Cosmos Laundromat: First Cycle — مغسلة الكون":"Cosmos Laundromat : First Cycle","Glass Half — نصف ممتلئ":"Glass Half","Caminandes: Gran Dillama — مغامرات اللاما 2":"Caminandes : Gran Dillama","Caminandes: Llamigos — مغامرات اللاما 3":"Caminandes : Llamigos","صقور الفضاء":"Faucons stellaires","صائد النجوم":"Attrape-étoiles","مبارزة البرق":"Duel éclair","حرب الأضواء":"Guerre de lumière","حلبة العمالقة":"Arène des géants","المشاهدة / المصدر الرسمي ↗":"Source officielle / regarder ↗","قائمة الحلقات":"Liste des épisodes","الحلقة":"Épisode","صفحة العمل":"Fiche de l’œuvre","أضف للمفضلة":"Ajouter aux favoris","إزالة من المفضلة":"Retirer des favoris","لا توجد ألعاب مطابقة.":"Aucun jeu correspondant.","المشاهدة غير متاحة داخل الموقع حالياً؛ لا يتوفر رابط عرض مرخّص لهذا العنوان.":"Aucun lien de lecture sous licence n’est actuellement disponible pour ce titre."});
  const originalText = new WeakMap();
  const lastText = new WeakMap();
  const originalAttrs = new WeakMap();
  let current = 'ar';

  function translateTextNode(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,textarea,input,select,option,.ca-language-switcher')) return;
    const now = node.nodeValue || '';
    let source = originalText.get(node);
    if (source === undefined || (lastText.has(node) && now !== lastText.get(node))) {
      source = now;
      originalText.set(node, source);
    }
    const trimmed = source.trim();
    if (!trimmed) return;
    const translated = current === 'ar' ? trimmed : (T[current]?.[trimmed] || trimmed);
    const next = source.replace(trimmed, translated);
    if (node.nodeValue !== next) node.nodeValue = next;
    lastText.set(node, next);
  }

  function translateElement(el) {
    if (!(el instanceof Element) || el.closest('.ca-language-switcher')) return;
    ['placeholder','title','aria-label'].forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      let saved = originalAttrs.get(el);
      if (!saved) { saved = {}; originalAttrs.set(el, saved); }
      if (saved[attr] === undefined || (saved[attr + '_last'] !== undefined && el.getAttribute(attr) !== saved[attr + '_last'])) {
        saved[attr] = el.getAttribute(attr);
      }
      const source = saved[attr];
      const value = current === 'ar' ? source : (T[current]?.[source] || source);
      if (el.getAttribute(attr) !== value) el.setAttribute(attr, value);
      saved[attr + '_last'] = value;
    });
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return; }
    if (root.nodeType === Node.ELEMENT_NODE) translateElement(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    if (root.querySelectorAll) root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(translateElement);
  }

  function ensureSwitcher() {
    if (document.querySelector('.ca-language-switcher')) return;
    const wrap = document.createElement('label');
    wrap.className = 'ca-language-switcher';
    wrap.setAttribute('aria-label','Language selector');
    const caption = document.createElement('span');
    caption.textContent = '🌐 اللغة / Language';
    const select = document.createElement('select');
    select.id = 'caLanguageSelect';
    Object.entries(LANGS).forEach(([value, info]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = info.label;
      select.appendChild(option);
    });
    select.value = current;
    select.addEventListener('change', () => setLanguage(select.value));
    wrap.append(caption, select);
    document.body.appendChild(wrap);
    const style = document.createElement('style');
    style.textContent = '.ca-language-switcher{position:fixed;z-index:10001;left:14px;bottom:14px;display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #8cff3870;border-radius:12px;background:rgba(5,15,9,.94);box-shadow:0 8px 28px #0008;color:#efffe7;font:700 11px system-ui;backdrop-filter:blur(12px)}.ca-language-switcher select{max-width:120px;padding:6px 8px;border:1px solid #456b43;border-radius:8px;background:#102017;color:#efffe7;font:700 12px system-ui}.ca-global-notice{margin:12px auto 16px;width:min(1160px,calc(100% - 28px));padding:10px 14px;border:1px solid #8cff3850;border-radius:11px;background:linear-gradient(110deg,#102719eF,#09150eF2);color:#dfffd1;font:600 12px/1.8 system-ui}.ca-global-notice strong{color:#aaff70}.ca-global-notice[hidden]{display:none!important}@media(max-width:600px){.ca-language-switcher{left:8px;bottom:8px;padding:7px 8px}.ca-language-switcher>span{font-size:10px}.ca-language-switcher select{max-width:105px}}';
    document.head.appendChild(style);
  }

  function noticeCopy() {
    const path = location.pathname.toLowerCase();
    const hash = location.hash.toLowerCase();
    const games = path.endsWith('/anion.html') || hash.includes('anion');
    const media = /\/(anime|cartoon|movies|series)\.html$/.test(path) || ['#anime','#cartoon','#movie','#movies','#series'].some(x => hash.startsWith(x));
    if (!games && !media) return null;
    if (games) return {
      ar: '<strong>قسم الألعاب العالمي:</strong> نهدف إلى إتاحة الألعاب للجمهور حول العالم؛ وقد يختلف التوافق والتوفر حسب اللعبة والجهاز والمنطقة.',
      en: '<strong>Global games:</strong> Games are intended for players worldwide; compatibility and availability may vary by game, device, and region.',
      ja: '<strong>世界向けゲーム:</strong> 世界中のプレイヤー向けです。対応状況や利用可否はゲーム、端末、地域によって異なります。',
      fr: '<strong>Jeux internationaux :</strong> les jeux visent un public mondial ; la compatibilité et la disponibilité varient selon le jeu, l’appareil et la région.'
    }[current];
    return {
      ar: '<strong>المشاهدة المرخصة:</strong> اعرض فقط الأعمال من أصحاب الحقوق أو مزوّدي الخدمة المصرّح لهم. قد يختلف التوفر من دولة إلى أخرى.',
      en: '<strong>Licensed viewing:</strong> Show titles only from rights holders or authorized providers. Availability may vary by country.',
      ja: '<strong>ライセンス視聴:</strong> 権利者または正規配信事業者の作品のみを掲載します。国によって視聴可否が異なる場合があります。',
      fr: '<strong>Visionnage sous licence :</strong> affichez uniquement les œuvres des ayants droit ou de fournisseurs autorisés. La disponibilité peut varier selon le pays.'
    }[current];
  }

  function updateNotice() {
    const main = document.querySelector('main#app');
    if (!main) return;
    let notice = document.getElementById('caGlobalNotice');
    const copy = noticeCopy();
    if (!copy) { if (notice) notice.hidden = true; return; }
    if (!notice) {
      notice = document.createElement('aside');
      notice.id = 'caGlobalNotice';
      notice.className = 'ca-global-notice';
      main.parentNode.insertBefore(notice, main);
    }
    notice.hidden = false;
    // Avoid rewriting identical markup: the body MutationObserver watches childList.
    // Replacing this HTML on every observer callback creates an infinite update loop.
    if (notice.innerHTML !== copy) notice.innerHTML = copy;
  }

  function setLanguage(lang) {
    current = LANGS[lang] ? lang : 'ar';
    document.documentElement.lang = current;
    document.documentElement.dir = LANGS[current].dir;
    try { localStorage.setItem(STORAGE_KEY, current); } catch (_) {}
    const select = document.getElementById('caLanguageSelect');
    if (select) select.value = current;
    const titles = {
      ar: document.title,
      en: 'CARTIOON ANION | Anime, Cartoons, Movies & Games',
      ja: 'CARTIOON ANION | アニメ・カートゥーン・映画・ゲーム',
      fr: 'CARTIOON ANION | Anime, dessins animés, films et jeux'
    };
    if (!window.__caOriginalTitle) window.__caOriginalTitle = document.title;
    document.title = current === 'ar' ? window.__caOriginalTitle : titles[current];
    translateTree(document.body);
    updateNotice();
  }

  function init() {
    let saved = 'ar';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'ar'; } catch (_) {}
    if (!LANGS[saved]) saved = 'ar';
    ensureSwitcher();
    setLanguage(saved);
    const observer = new MutationObserver(records => {
      let appChanged = false;
      records.forEach(record => {
        const target = record.target.nodeType === Node.ELEMENT_NODE
          ? record.target
          : record.target.parentElement;
        // The notice is maintained by updateNotice itself. Ignore its subtree,
        // otherwise translation mutations can feed back into the observer.
        if (target && target.closest && target.closest('#caGlobalNotice')) return;
        if (record.type === 'childList') {
          record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE &&
                (node.id === 'caGlobalNotice' || (node.closest && node.closest('#caGlobalNotice')))) return;
            translateTree(node);
          });
          appChanged = true;
        }
        if (record.type === 'attributes') {
          translateElement(record.target);
          appChanged = true;
        }
      });
      if (appChanged) updateNotice();
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['placeholder','title','aria-label'] });
    window.addEventListener('hashchange', updateNotice);
    window.addEventListener('pageshow', updateNotice);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();