const products = [
  { id: "video-15", seconds: 15, category: "short", price: 5, featured: false, description: { en: "A quick, polished edit for a short social post.", ar: "مونتاج سريع ومتقن لمقطع قصير على وسائل التواصل." } },
  { id: "video-30", seconds: 30, category: "short", price: 8, featured: true, description: { en: "A punchy edit for reels, stories, and short promos.", ar: "مونتاج حيوي للريلز والقصص والإعلانات القصيرة." } },
  { id: "video-45", seconds: 45, category: "medium", price: 10, featured: true, description: { en: "A balanced edit with room to tell your story.", ar: "مونتاج متوازن يمنح قصتك مساحة لتظهر." } },
  { id: "video-60", seconds: 60, category: "medium", price: 14, featured: false, description: { en: "A one-minute edit for a fuller social video.", ar: "مونتاج لمدة دقيقة لمقطع اجتماعي متكامل." } },
  { id: "video-90", seconds: 90, category: "long", price: 20, featured: false, description: { en: "Extra time for a product story or event recap.", ar: "وقت إضافي لقصة منتج أو ملخص فعالية." } },
  { id: "video-120", seconds: 120, category: "long", price: 25, featured: false, description: { en: "A two-minute edit for a more detailed story.", ar: "مونتاج لدقيقتين لعرض قصة بتفاصيل أكثر." } },
  { id: "long-video-5", seconds: 300, category: "long", price: 50, featured: true, longPackage: true, description: { en: "A complete five-minute edit for explainers, events, and brand stories.", ar: "مونتاج متكامل لخمس دقائق للشروحات والفعاليات وقصص العلامات التجارية." } },
  { id: "long-video-10", seconds: 600, category: "long", price: 90, featured: true, longPackage: true, description: { en: "A ten-minute edit for in-depth stories and extended event coverage.", ar: "مونتاج لعشر دقائق للقصص المتعمقة وتغطية الفعاليات." } },
  { id: "long-video-15", seconds: 900, category: "long", price: 125, featured: false, longPackage: true, description: { en: "A fifteen-minute edit for full presentations and long-form content.", ar: "مونتاج لخمس عشرة دقيقة للعروض والمحتوى الطويل." } },
];

const subscriptionPlans = [
  { id: "subscription-starter", nameKey: "planStarter", videosPerMonth: 8, weeklyLimit: 2, price: 58, featured: false, description: { en: "A steady start for creators who post every week.", ar: "بداية مناسبة لصنّاع المحتوى الذين ينشرون أسبوعياً." } },
  { id: "subscription-creator", nameKey: "planCreator", videosPerMonth: 12, weeklyLimit: 3, price: 86, featured: true, description: { en: "A dependable rhythm for growing social channels.", ar: "وتيرة مناسبة لتطوير قنوات التواصل الاجتماعي." } },
  { id: "subscription-studio", nameKey: "planStudio", videosPerMonth: 20, weeklyLimit: 5, price: 144, featured: false, description: { en: "More monthly edits for busy teams and brands.", ar: "مونتاجات شهرية أكثر للفرق والعلامات التجارية النشطة." } },
];

const USD_TO_EGP_RATE = 54;

const translations = {
  en: {
    skipLink: "Skip to content", brandLabel: "Y-Cuts Production — Home",
    navLabel: "Main navigation", navHome: "Home", navPackages: "Packages", navLongVideos: "Long videos", navSubscriptions: "Monthly plans", navCustom: "Customize", navHow: "How it works", cart: "Cart",
    languageLabel: "Switch language to Arabic", languageButton: "العربية",
    switchToEgp: "Switch currency to Egyptian pounds", switchToUsd: "Switch currency to U.S. dollars",
    currencyConverted: "Prices use an approximate rate of 1 USD = {rate} EGP. Confirm the final price before ordering.",
    currencyReturnedToUsd: "Prices are shown in U.S. dollars",
    currencyOrderNote: "EGP amounts use an approximate rate of 1 USD = {rate} EGP. Please confirm the final price before ordering.",
    heroEyebrow: "Y-Cuts video editing", heroTitle: "Your next video,<br />made to stand out.",
    heroDescription: "Choose a ready-to-order editing package. Pick the video length that fits your idea and let us help bring it to life.",
    heroButton: "Explore packages", heroNote: "Video editing, made simple", heroBenefits: "Package benefits",
    heroBenefitOne: "Clear package options", heroBenefitTwo: "Upfront pricing",
    heroArtLabel: "A cinematic video preview", heroImageCaption: "Make your story memorable",
    heroCardTitle: "Your idea, edited", heroCardCopy: "Choose a length to get started",
    catalogEyebrow: "Choose your video length", catalogTitle: "Video editing packages",
    catalogDescription: "Pick a duration that fits your project. Every package is priced upfront.",
    catalogDisclaimer: "Package prices are examples and can be updated to match your services. EGP conversions use an approximate rate of 1 USD = {rate} EGP.",
    sortBy: "Sort by", sortFeatured: "Recommended", sortLow: "Price: low to high", sortHigh: "Price: high to low",
    filterPackages: "Filter packages by duration", filterAll: "All packages (6)", filterShort: "Up to 30 sec",
    filterMedium: "45–60 sec", filterLong: "90 sec+", searchLabel: "Search packages",
    searchPlaceholder: "Search packages...", emptyState: "No packages match your search. Try another term.",
    howEyebrow: "Simple from start to finish", howTitle: "From package to finished video",
    stepOneTitle: "Choose a length", stepOneCopy: "Pick the package that fits your video's runtime.",
    stepTwoTitle: "Add to your cart", stepTwoCopy: "Review your package and price before checkout.",
    stepThreeTitle: "Bring your idea", stepThreeCopy: "We’ll work with you on the edit after your order.",
    ctaEyebrow: "Have a different project?", ctaTitle: "Let’s make it happen.",
    ctaCopy: "Choose a package to get started with Y-Cuts Production.", ctaButton: "View packages",
    footerBrandLabel: "Y-Cuts Production — back to top", footerCopy: "Video editing to bring your story to life.",
    allRightsReserved: "All rights reserved.",
    yourPicks: "Your picks", closeCart: "Close cart", cartEmptyTitle: "Your cart is empty",
    cartEmptyCopy: "Choose a video package to get started.", browsePackages: "Browse packages",
    total: "Total", demoNote: "Demo only — online payments are not enabled.", checkout: "Review order",
    closePreview: "Close preview", packagePreview: "Package preview", addToCart: "Add to cart",
    previewDisclaimer: "Package details are examples. Confirm the final service scope before ordering.",
    longEyebrow: "More room for your story", longTitle: "Long-form video packages",
    longDescription: "Need a longer edit? Choose a bundle for in-depth stories, events, and presentations.",
    longDisclaimer: "Example bundle pricing: 5 minutes {five}, 10 minutes {ten}, 15 minutes {fifteen}. EGP conversions use an approximate rate of {rate} EGP per USD.",
    longForm: "Long form",
    subscriptionsEyebrow: "A consistent content rhythm",
    subscriptionsTitle: "Monthly video plans",
    subscriptionsDescription: "Choose a monthly allowance of 30-second edited videos, with a clear weekly limit.",
    subscriptionsDisclaimer: "Subscription billing is not connected in this demo. Add a plan to your Messenger order request to confirm availability and terms. EGP conversions are approximate (1 USD = {rate} EGP).",
    planStarter: "Starter", planCreator: "Creator", planStudio: "Studio",
    planVideosPerMonth: "{count} × 30-sec videos per month",
    planWeeklyLimit: "Up to {count} videos per week", planPopular: "Most popular",
    individualPlanPrice: "Bought individually: {price}", subscriptionSavings: "Save {amount} each month",
    perMonth: "per month", perMonthShort: "/ month", addSubscription: "Add monthly plan",
    monthlyTotal: "Monthly subscription total", oneTimeTotal: "One-time total",
    subscriptionCartDetails: "{videos} × 30-sec videos/month · up to {weekly} per week",
    subscriptionAlreadyAdded: "That monthly plan is already in your cart",
    customEyebrow: "Made around your brief", customTitle: "Build your own package",
    customDescription: "Set your video requirements to get an instant estimate. Custom pricing starts at {price} per minute.",
    customDuration: "Video duration (minutes)", customFormat: "Video format",
    formatLandscape: "Landscape (16:9)", formatVertical: "Vertical (9:16)", formatSquare: "Square (1:1)",
    customResolution: "Resolution", resolution1080: "Full HD (1080p)", resolution4k: "4K (+{price})",
    customStyle: "Editing style", styleClean: "Clean and modern", styleCinematic: "Cinematic", styleFast: "Fast-paced",
    customExtras: "Optional extras", captions: "Subtitles / captions (+{price})",
    motionGraphics: "Motion graphics (+{price})", rushDelivery: "Rush delivery (+{price})",
    estimateLabel: "Estimated package price", estimateNote: "This is an estimate; your final quote may vary with the project brief. EGP conversions are approximate (1 USD = {rate} EGP).",
    customAdd: "Add custom package to cart", customCartDetails: "Custom: {minutes} min · {format} · {resolution} · {style}{extras}",
    extraCaptions: "captions", extraGraphics: "motion graphics", extraRush: "rush delivery",
    styleDetailClean: "clean and modern", styleDetailCinematic: "cinematic", styleDetailFast: "fast-paced",
    formatDetailLandscape: "landscape", formatDetailVertical: "vertical", formatDetailSquare: "square",
    resolutionDetail1080: "1080p", resolutionDetail4k: "4K",
    customAdded: "Your custom package was added to the cart",
    minuteDuration: "{minutes}-minute video", customPackageName: "Custom {minutes}-minute video",
    unitMinutes: "MIN", unitSeconds: "SEC",
    close: "Close", lastStep: "One last step", checkoutTitle: "Send your package details",
    checkoutCopy: "Review your order, then copy its details and open Messenger to send your request. Online payment is not enabled.",
    orderAction: "Copy details & open Messenger",
    orderCopied: "Order details copied. Paste them into the Messenger chat that just opened.",
    orderCopyAlert: "Your order details were copied. Paste them into the Messenger chat to send your request.",
    orderCopyFallback: "Clipboard access was blocked. Copy the order details below and paste them into Messenger.",
    orderCopyFallbackAlert: "Messenger opened, but the order details could not be copied. Copy them from the box and paste them into Messenger.",
    openMessenger: "Open Messenger", orderFallbackLabel: "Order details to copy manually",
    orderTextHeading: "Y-Cuts Production — order request",
    backToStore: "Back to packages", oneTime: "one-time package price", digitalService: "Video editing service",
    addLabel: "Add {name} to cart", previewLabel: "View {name} details", removeLabel: "Remove {name} from cart",
    remove: "Remove", added: "Package added to your cart", quantity: "Qty {count}",
    checkoutTotal: "Total", cartLine: "{name} × {count}", duration: "{seconds} sec video",
    packageEyebrow: "VIDEO EDIT", previewTag: "Y-CUTS / EDIT PACKAGE",
  },
  ar: {
    skipLink: "انتقل إلى المحتوى", brandLabel: "Y-Cuts Production — الرئيسية",
    navLabel: "التنقل الرئيسي", navHome: "الرئيسية", navPackages: "الباقات", navLongVideos: "فيديوهات طويلة", navSubscriptions: "اشتراكات شهرية", navCustom: "خصّص باقتك", navHow: "كيف نعمل؟", cart: "السلة",
    languageLabel: "تغيير اللغة إلى الإنجليزية", languageButton: "English",
    switchToEgp: "تغيير العملة إلى الجنيه المصري", switchToUsd: "تغيير العملة إلى الدولار الأمريكي",
    currencyConverted: "الأسعار محسوبة بسعر تقريبي: ١ دولار = {rate} جنيه مصري. أكّد السعر النهائي قبل الطلب.",
    currencyReturnedToUsd: "الأسعار معروضة بالدولار الأمريكي",
    currencyOrderNote: "المبالغ بالجنيه محسوبة بسعر تقريبي: ١ دولار = {rate} جنيه. يرجى تأكيد السعر النهائي قبل الطلب.",
    heroEyebrow: "مونتاج فيديو من Y-Cuts", heroTitle: "فيديوك القادم،<br />بأسلوب يلفت الأنظار.",
    heroDescription: "اختر باقة مونتاج جاهزة للطلب. حدد مدة الفيديو المناسبة لفكرتك، ودعنا نساعدك في تنفيذها.",
    heroButton: "استكشف الباقات", heroNote: "مونتاج فيديو بكل سهولة", heroBenefits: "مميزات الباقات",
    heroBenefitOne: "خيارات باقات واضحة", heroBenefitTwo: "أسعار محددة مسبقاً",
    heroArtLabel: "معاينة سينمائية لفيديو", heroImageCaption: "اجعل قصتك لا تُنسى",
    heroCardTitle: "فكرتك، بمونتاج متقن", heroCardCopy: "اختر المدة وابدأ",
    catalogEyebrow: "اختر مدة الفيديو", catalogTitle: "باقات مونتاج الفيديو",
    catalogDescription: "اختر المدة التي تناسب مشروعك. سعر كل باقة واضح من البداية.",
    catalogDisclaimer: "الأسعار المعروضة أمثلة قابلة للتعديل بما يناسب خدماتك. التحويل إلى الجنيه تقريبي (١ دولار = {rate} جنيه).",
    sortBy: "ترتيب حسب", sortFeatured: "مقترحة", sortLow: "السعر: الأقل أولاً", sortHigh: "السعر: الأعلى أولاً",
    filterPackages: "تصفية الباقات حسب المدة", filterAll: "كل الباقات (٦)", filterShort: "حتى ٣٠ ثانية",
    filterMedium: "٤٥–٦٠ ثانية", filterLong: "٩٠ ثانية فأكثر", searchLabel: "ابحث في الباقات",
    searchPlaceholder: "ابحث عن باقة...", emptyState: "ما لقينا باقات تطابق بحثك. جرّب كلمة ثانية.",
    howEyebrow: "بكل سهولة", howTitle: "من اختيار الباقة إلى الفيديو",
    stepOneTitle: "اختر المدة", stepOneCopy: "حدد الباقة المناسبة لمدة الفيديو الذي تريده.",
    stepTwoTitle: "أضف إلى السلة", stepTwoCopy: "راجع الباقة والسعر قبل متابعة الطلب.",
    stepThreeTitle: "شاركنا فكرتك", stepThreeCopy: "نعمل معك على المونتاج بعد طلبك.",
    ctaEyebrow: "عندك مشروع مختلف؟", ctaTitle: "خلّنا نبدأ بتنفيذه.",
    ctaCopy: "اختر باقة وابدأ مشروعك مع Y-Cuts Production.", ctaButton: "عرض الباقات",
    footerBrandLabel: "Y-Cuts Production — إلى الأعلى", footerCopy: "مونتاج فيديو يساعد قصتك على الظهور.",
    allRightsReserved: "جميع الحقوق محفوظة.",
    yourPicks: "اختياراتك", closeCart: "إغلاق السلة", cartEmptyTitle: "سلتك فارغة",
    cartEmptyCopy: "اختر باقة مونتاج فيديو للبدء.", browsePackages: "تصفّح الباقات",
    total: "الإجمالي", demoNote: "نسخة تجريبية — الدفع الإلكتروني غير مفعّل.", checkout: "مراجعة الطلب",
    closePreview: "إغلاق المعاينة", packagePreview: "معاينة الباقة", addToCart: "أضف إلى السلة",
    previewDisclaimer: "تفاصيل الباقات أمثلة. أكّد نطاق الخدمة النهائي قبل الطلب.",
    longEyebrow: "مساحة أكبر لقصتك", longTitle: "باقات الفيديو الطويل",
    longDescription: "تحتاج مونتاجاً أطول؟ اختر باقة تناسب القصص المتعمقة والفعاليات والعروض.",
    longDisclaimer: "أسعار الباقات أمثلة: ٥ دقائق بـ {five}، ١٠ دقائق بـ {ten}، ١٥ دقيقة بـ {fifteen}. التحويل إلى الجنيه تقريبي: {rate} جنيه لكل دولار.",
    longForm: "فيديو طويل",
    subscriptionsEyebrow: "وتيرة مستمرة للمحتوى",
    subscriptionsTitle: "اشتراكات الفيديو الشهرية",
    subscriptionsDescription: "اختر رصيداً شهرياً من فيديوهات المونتاج لمدة ٣٠ ثانية، مع حد أسبوعي واضح.",
    subscriptionsDisclaimer: "الفوترة الشهرية غير مفعّلة في هذه النسخة التجريبية. أضف الباقة إلى طلب ماسنجر لتأكيد التوفر والتفاصيل. التحويل إلى الجنيه تقريبي (١ دولار = {rate} جنيه).",
    planStarter: "البداية", planCreator: "صانع محتوى", planStudio: "الاستوديو",
    planVideosPerMonth: "{count} فيديو مدة ٣٠ ثانية شهرياً",
    planWeeklyLimit: "حتى {count} فيديو أسبوعياً", planPopular: "الأكثر طلباً",
    individualPlanPrice: "سعر الشراء الفردي: {price}", subscriptionSavings: "وفّر {amount} شهرياً",
    perMonth: "شهرياً", perMonthShort: "/ شهرياً", addSubscription: "أضف الاشتراك الشهري",
    monthlyTotal: "إجمالي الاشتراك الشهري", oneTimeTotal: "إجمالي المشتريات لمرة واحدة",
    subscriptionCartDetails: "{videos} فيديو مدة ٣٠ ثانية شهرياً · حتى {weekly} أسبوعياً",
    subscriptionAlreadyAdded: "هذه الباقة الشهرية موجودة بالفعل في سلتك",
    customEyebrow: "مصممة حسب طلبك", customTitle: "أنشئ باقتك الخاصة",
    customDescription: "حدّد متطلبات الفيديو لتحصل على تقدير فوري. يبدأ سعر المونتاج المخصص من {price} للدقيقة.",
    customDuration: "مدة الفيديو (بالدقائق)", customFormat: "أبعاد الفيديو",
    formatLandscape: "أفقي (16:9)", formatVertical: "عمودي (9:16)", formatSquare: "مربع (1:1)",
    customResolution: "الدقة", resolution1080: "Full HD (1080p)", resolution4k: "4K (+{price})",
    customStyle: "أسلوب المونتاج", styleClean: "بسيط وعصري", styleCinematic: "سينمائي", styleFast: "سريع الإيقاع",
    customExtras: "إضافات اختيارية", captions: "ترجمة نصية (+{price})",
    motionGraphics: "رسوم متحركة (+{price})", rushDelivery: "تسليم مستعجل (+{price})",
    estimateLabel: "السعر التقديري للباقة", estimateNote: "هذا تقدير أولي؛ قد يتغير السعر النهائي حسب تفاصيل المشروع. التحويل إلى الجنيه تقريبي (١ دولار = {rate} جنيه).",
    customAdd: "أضف الباقة المخصصة إلى السلة", customCartDetails: "مخصص: {minutes} دقائق · {format} · {resolution} · {style}{extras}",
    extraCaptions: "ترجمة نصية", extraGraphics: "رسوم متحركة", extraRush: "تسليم مستعجل",
    styleDetailClean: "بسيط وعصري", styleDetailCinematic: "سينمائي", styleDetailFast: "سريع الإيقاع",
    formatDetailLandscape: "أفقي", formatDetailVertical: "عمودي", formatDetailSquare: "مربع",
    resolutionDetail1080: "1080p", resolutionDetail4k: "4K",
    customAdded: "أُضيفت باقتك المخصصة إلى السلة",
    minuteDuration: "فيديو {minutes} دقائق", customPackageName: "فيديو مخصص لمدة {minutes} دقائق",
    unitMinutes: "دقيقة", unitSeconds: "ثانية",
    close: "إغلاق", lastStep: "الخطوة الأخيرة", checkoutTitle: "أرسل تفاصيل باقتك",
    checkoutCopy: "راجع طلبك، ثم انسخ التفاصيل وافتح ماسنجر لإرسال طلبك. الدفع الإلكتروني غير مفعّل.",
    orderAction: "انسخ التفاصيل وافتح ماسنجر",
    orderCopied: "نُسخت تفاصيل الطلب. الصقها في محادثة ماسنجر التي فُتحت.",
    orderCopyAlert: "نُسخت تفاصيل طلبك. الصقها في محادثة ماسنجر لإرسال طلبك.",
    orderCopyFallback: "تعذر الوصول إلى الحافظة. انسخ تفاصيل الطلب أدناه والصقها في ماسنجر.",
    orderCopyFallbackAlert: "فُتح ماسنجر، لكن تعذر نسخ تفاصيل الطلب. انسخها من المربع والصقها في ماسنجر.",
    openMessenger: "افتح ماسنجر", orderFallbackLabel: "تفاصيل الطلب لنسخها يدوياً",
    orderTextHeading: "Y-Cuts Production — طلب جديد",
    backToStore: "العودة إلى الباقات", oneTime: "سعر الباقة لمرة واحدة", digitalService: "خدمة مونتاج فيديو",
    addLabel: "أضف باقة {name} إلى السلة", previewLabel: "اعرض تفاصيل باقة {name}", removeLabel: "أزل باقة {name} من السلة",
    remove: "إزالة", added: "أُضيفت الباقة إلى سلتك", quantity: "الكمية {count}",
    checkoutTotal: "الإجمالي", cartLine: "{name} × {count}", duration: "فيديو {seconds} ثانية",
    packageEyebrow: "مونتاج فيديو", previewTag: "Y-CUTS / باقة مونتاج",
  },
};

const productGrid = document.querySelector("#product-grid");
const longProductGrid = document.querySelector("#long-product-grid");
const subscriptionGrid = document.querySelector("#subscription-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const emptyState = document.querySelector("#empty-state");
const cartToggle = document.querySelector("#cart-toggle");
const cartPanel = document.querySelector("#cart-panel");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const cartMonthlyTotal = document.querySelector("#cart-monthly-total");
const cartOneTimeRow = document.querySelector("#cart-one-time-row");
const cartMonthlyRow = document.querySelector("#cart-monthly-row");
const pageScrim = document.querySelector("#page-scrim");
const previewDialog = document.querySelector("#preview-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const toast = document.querySelector("#toast");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const languageToggle = document.querySelector("#language-toggle");
const currencyToggle = document.querySelector("#currency-toggle");
const customForm = document.querySelector("#custom-package-form");

let selectedCategory = "all";
let language = loadLanguage();
let currency = "USD";
let cart = loadCart();
let activePreviewId = null;
let toastTimer;
let customPackageSequence = 0;
let currentOrderText = "";

function loadLanguage() {
  try {
    return localStorage.getItem("ycuts-language") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function loadCurrencyPreference() {
  try {
    return localStorage.getItem("ycuts-currency") === "EGP" ? "EGP" : "USD";
  } catch (error) {
    console.error("Could not read the currency preference:", error);
    return "USD";
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("ycuts-cart") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((entry) => (products.some((product) => product.id === entry.id)
      || subscriptionPlans.some((plan) => plan.id === entry.id) || isValidCustomCartItem(entry))
      && Number.isInteger(entry.quantity) && entry.quantity > 0);
  } catch {
    return [];
  }
}

function isValidCustomCartItem(entry) {
  const custom = entry?.custom;
  return typeof entry?.id === "string" && entry.id.startsWith("custom-")
    && Number.isInteger(custom?.minutes) && custom.minutes >= 1 && custom.minutes <= 30
    && ["landscape", "vertical", "square"].includes(custom.format)
    && ["1080", "4k"].includes(custom.resolution)
    && ["clean", "cinematic", "fast"].includes(custom.style)
    && typeof custom.captions === "boolean" && typeof custom.graphics === "boolean"
    && typeof custom.rush === "boolean";
}

function customPrice(custom) {
  return custom.minutes * 14
    + (custom.resolution === "4k" ? 15 : 0)
    + (custom.captions ? 10 : 0)
    + (custom.graphics ? 20 : 0)
    + (custom.rush ? 25 : 0);
}

function cartProduct(item) {
  const product = products.find((entry) => entry.id === item.id);
  if (product) return product;
  const subscription = subscriptionPlans.find((plan) => plan.id === item.id);
  if (subscription) return { ...subscription, subscription: true };
  if (!isValidCustomCartItem(item)) return null;
  return {
    id: item.id,
    seconds: item.custom.minutes * 60,
    price: customPrice(item.custom),
    custom: item.custom,
    description: { en: "", ar: "" },
  };
}

function t(key, values = {}) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    translations[language][key] || key,
  );
}

function formatPrice(price) {
  const displayPrice = currency === "EGP" ? price * USD_TO_EGP_RATE : price;
  return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(displayPrice);
}

function updateCurrencyButton() {
  currencyToggle.textContent = currency;
  currencyToggle.setAttribute("aria-label", t(currency === "USD" ? "switchToEgp" : "switchToUsd"));
}

function formatExchangeRate() {
  return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(USD_TO_EGP_RATE);
}

function saveCurrencyPreference() {
  try {
    localStorage.setItem("ycuts-currency", currency);
  } catch (error) {
    console.error("Could not save the currency preference:", error);
  }
}

function setCurrency(nextCurrency, announce = true) {
  currency = nextCurrency;
  saveCurrencyPreference();
  applyLanguage();
  updateCart();
  updateCustomEstimate();
  if (announce) {
    showToast(currency === "EGP"
      ? t("currencyConverted", { rate: formatExchangeRate() })
      : t("currencyReturnedToUsd"));
  }
}

function formatDuration(seconds) {
  const minutes = seconds / 60;
  if (Number.isInteger(minutes) && minutes >= 1) {
    const localizedMinutes = new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(minutes);
    return t("minuteDuration", { minutes: localizedMinutes });
  }
  const localizedSeconds = new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(seconds);
  return t("duration", { seconds: localizedSeconds });
}

function packageName(product) {
  if (product.subscription) return t(product.nameKey);
  if (product.custom) {
    const minutes = new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(product.custom.minutes);
    return t("customPackageName", { minutes });
  }
  return formatDuration(product.seconds);
}

function subscriptionDetails(plan) {
  return t("subscriptionCartDetails", {
    videos: new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(plan.videosPerMonth),
    weekly: new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(plan.weeklyLimit),
  });
}

function applyLanguage() {
  const dictionary = translations[language];
  const rate = formatExchangeRate();
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar"
    ? "Y-Cuts Production — باقات مونتاج الفيديو"
    : "Y-Cuts Production — Video editing packages";
  document.querySelector('meta[name="description"]').content = language === "ar"
    ? "اختر باقة مونتاج الفيديو المناسبة لمشروعك من Y-Cuts Production."
    : "Choose a video editing package for your next project with Y-Cuts Production.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation === undefined) return;
    if (element.dataset.i18n === "heroTitle") element.innerHTML = translation;
    else {
      const priceValues = {
        customDescription: { price: formatPrice(14) },
        catalogDisclaimer: { rate },
        longDisclaimer: { five: formatPrice(50), ten: formatPrice(90), fifteen: formatPrice(125), rate },
        subscriptionsDisclaimer: { rate },
        resolution4k: { price: formatPrice(15) },
        captions: { price: formatPrice(10) },
        motionGraphics: { price: formatPrice(20) },
        rushDelivery: { price: formatPrice(25) },
        estimateNote: { rate },
      }[element.dataset.i18n];
      element.textContent = priceValues ? t(element.dataset.i18n, priceValues) : translation;
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = dictionary[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", dictionary[element.dataset.i18nAriaLabel]);
  });

  languageToggle.textContent = t("languageButton");
  languageToggle.setAttribute("aria-label", t("languageLabel"));
  updateCurrencyButton();
  document.querySelector("#menu-toggle").setAttribute("aria-label", language === "ar" ? "فتح القائمة" : "Open menu");
  document.querySelector("#cart-close").setAttribute("aria-label", t("closeCart"));
  document.querySelector("#preview-image .preview-stamp").textContent = t("previewTag");
  try {
    localStorage.setItem("ycuts-language", language);
  } catch {
    // Language changes still work for the current page if storage is unavailable.
  }
}

function productCard(product) {
  const name = packageName(product);
  const runtime = product.seconds >= 60 && product.seconds % 60 === 0
    ? new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(product.seconds / 60)
    : new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(product.seconds);
  const runtimeUnit = product.seconds >= 60 && product.seconds % 60 === 0 ? t("unitMinutes") : t("unitSeconds");
  return `
    <article class="product-card reveal-on-scroll" data-id="${product.id}">
      <div class="product-image package-art package-art-${product.seconds}" role="img" aria-label="${name}">
        <span class="product-tag">${t("packageEyebrow")}</span>
        <button class="preview-button" type="button" data-preview="${product.id}" aria-label="${t("previewLabel", { name })}">
          <span aria-hidden="true">⌕</span>
        </button>
        <span class="package-runtime">${runtime}<small>${runtimeUnit}</small></span>
        <span class="product-duration">${formatDuration(product.seconds)}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${t("digitalService")}</span>
        <h3>${name}</h3>
        <p class="product-description">${product.description[language]}</p>
        <div class="product-specs"><span>MP4</span><span>${t("packageEyebrow")}</span>${product.longPackage ? `<span>${t("longForm")}</span>` : ""}</div>
        <div class="product-buy-row">
          <span class="product-price"><strong>${formatPrice(product.price)}</strong><small>${t("oneTime")}</small></span>
          <button class="add-button" type="button" data-add="${product.id}">
            <span aria-hidden="true">＋</span> ${t("addToCart")}
          </button>
        </div>
      </div>
    </article>`;
}

function subscriptionCard(plan) {
  const name = t(plan.nameKey);
  const individualPrice = plan.videosPerMonth * products.find((product) => product.id === "video-30").price;
  const savings = individualPrice - plan.price;
  return `
    <article class="subscription-card reveal-on-scroll${plan.featured ? " is-featured" : ""}">
      ${plan.featured ? `<span class="subscription-badge">${t("planPopular")}</span>` : ""}
      <div class="subscription-card-heading">
        <h3>${name}</h3>
        <p>${plan.description[language]}</p>
      </div>
      <div class="subscription-price"><strong>${formatPrice(plan.price)}</strong><span>${t("perMonth")}</span></div>
      <ul class="subscription-benefits">
        <li>${t("planVideosPerMonth", { count: new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(plan.videosPerMonth) })}</li>
        <li>${t("planWeeklyLimit", { count: new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(plan.weeklyLimit) })}</li>
      </ul>
      <div class="subscription-savings">
        <span>${t("individualPlanPrice", { price: formatPrice(individualPrice) })}</span>
        <strong>${t("subscriptionSavings", { amount: formatPrice(savings) })}</strong>
      </div>
      <button class="button ${plan.featured ? "button-primary" : "button-secondary"} subscription-add-button" type="button" data-subscribe="${plan.id}">${t("addSubscription")}</button>
    </article>`;
}

function renderProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase(language);
  let visibleProducts = products.filter((product) => !product.longPackage && product.seconds < 300).filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const searchable = `${packageName(product)} ${product.description[language]}`
      .toLocaleLowerCase(language);
    return matchesCategory && searchable.includes(term);
  });

  if (sortSelect.value === "price-low") visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  if (sortSelect.value === "featured") visibleProducts = [...visibleProducts].sort((a, b) => Number(b.featured) - Number(a.featured));

  productGrid.innerHTML = visibleProducts.map(productCard).join("");
  longProductGrid.innerHTML = products.filter((product) => product.longPackage).map(productCard).join("");
  subscriptionGrid.innerHTML = subscriptionPlans.map(subscriptionCard).join("");
  emptyState.hidden = visibleProducts.length > 0;
  bindProductCardInteractions(productGrid);
  bindProductCardInteractions(longProductGrid);
  observeRevealTargets();
}

const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const supportsFinePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
const revealObserver = !prefersReducedMotion && typeof window.IntersectionObserver === "function"
  ? new window.IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("is-pending");
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 })
  : null;

function observeRevealTargets() {
  if (!revealObserver) return;
  document.querySelectorAll(".reveal-on-scroll:not(.is-visible):not(.is-pending)").forEach((target) => {
    target.classList.add("is-pending");
    revealObserver.observe(target);
  });
}

function bindProductCardInteractions(grid) {
  if (!supportsFinePointer || prefersReducedMotion) return;
  grid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`);
      card.style.setProperty("--tilt-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    });
  });
}

function saveCart() {
  try {
    localStorage.setItem("ycuts-cart", JSON.stringify(cart));
  } catch {
    showToast(language === "ar" ? "تعذر حفظ السلة على هذا الجهاز" : "Could not save your cart on this device");
  }
}

function updateCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const totals = cart.reduce((result, item) => {
    const product = cartProduct(item);
    if (product) {
      const key = product.subscription ? "monthly" : "oneTime";
      result[key] += product.price * item.quantity;
    }
    return result;
  }, { oneTime: 0, monthly: 0 });

  cartCount.textContent = new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(count);
  cartItems.innerHTML = cart.map((item) => {
    const product = cartProduct(item);
    if (!product) return "";
    const name = packageName(product);
    const details = product.subscription
      ? subscriptionDetails(product)
      : product.custom ? customDetails(product.custom) : "";
    const amount = `${formatPrice(product.price)}${product.subscription ? ` ${t("perMonthShort")}` : ""}`;
    return `
      <article class="cart-item">
        <div class="cart-thumb ${product.subscription ? "subscription-thumb" : `package-art-${product.seconds}`}" role="img" aria-label="${name}"></div>
        <div class="cart-item-details"><strong>${name}</strong><small>${details ? `${details} · ` : ""}${amount}${item.quantity > 1 ? ` · ${t("quantity", { count: item.quantity })}` : ""}</small></div>
        <button class="remove-item" type="button" data-remove="${product.id}" aria-label="${t("removeLabel", { name })}">${t("remove")}</button>
      </article>`;
  }).join("");

  const hasItems = cart.length > 0;
  cartEmpty.hidden = hasItems;
  cartSummary.hidden = !hasItems;
  cartOneTimeRow.hidden = totals.oneTime === 0;
  cartMonthlyRow.hidden = totals.monthly === 0;
  cartTotal.textContent = formatPrice(totals.oneTime);
  cartMonthlyTotal.textContent = formatPrice(totals.monthly);
  cartItems.hidden = !hasItems;
  saveCart();
  renderProducts();
}

function setCartOpen(isOpen) {
  cartPanel.classList.toggle("is-open", isOpen);
  cartPanel.setAttribute("aria-hidden", String(!isOpen));
  cartToggle.setAttribute("aria-expanded", String(isOpen));
  pageScrim.hidden = !isOpen;
  document.querySelectorAll("main, .site-header, .site-footer").forEach((element) => {
    element.inert = isOpen;
  });
  if (isOpen) document.querySelector("#cart-close").focus();
  else cartToggle.focus();
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  updateCart();
  showToast(t("added"));
}

function addSubscriptionToCart(id) {
  if (!subscriptionPlans.some((plan) => plan.id === id)) return;
  if (cart.some((item) => item.id === id)) {
    showToast(t("subscriptionAlreadyAdded"));
    return;
  }
  cart.push({ id, quantity: 1 });
  updateCart();
  showToast(t("added"));
}

function customDetails(custom) {
  const format = t(`formatDetail${custom.format[0].toUpperCase()}${custom.format.slice(1)}`);
  const resolution = t(custom.resolution === "4k" ? "resolutionDetail4k" : "resolutionDetail1080");
  const style = t(`styleDetail${custom.style[0].toUpperCase()}${custom.style.slice(1)}`);
  const extras = [
    custom.captions ? t("extraCaptions") : "",
    custom.graphics ? t("extraGraphics") : "",
    custom.rush ? t("extraRush") : "",
  ].filter(Boolean);
  return t("customCartDetails", {
    minutes: new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(custom.minutes),
    format,
    resolution,
    style,
    extras: extras.length ? ` · ${extras.join(", ")}` : "",
  });
}

function customSelections() {
  return {
    minutes: Number(document.querySelector("#custom-minutes").value),
    format: document.querySelector("#custom-format").value,
    resolution: document.querySelector("#custom-resolution").value,
    style: document.querySelector("#custom-style").value,
    captions: document.querySelector("#custom-captions").checked,
    graphics: document.querySelector("#custom-graphics").checked,
    rush: document.querySelector("#custom-rush").checked,
  };
}

function updateCustomEstimate() {
  if (!customForm.checkValidity()) {
    document.querySelector("#custom-estimate").textContent = "—";
    document.querySelector("#custom-summary").textContent = "";
    return;
  }
  const selections = customSelections();
  document.querySelector("#custom-estimate").textContent = formatPrice(customPrice(selections));
  document.querySelector("#custom-summary").textContent = customDetails(selections);
}

function addCustomPackage() {
  if (!customForm.reportValidity()) return;
  const custom = customSelections();
  cart.push({ id: `custom-${Date.now()}-${++customPackageSequence}`, quantity: 1, custom });
  updateCart();
  showToast(t("customAdded"));
}

function openPreview(id) {
  const product = products.find((entry) => entry.id === id);
  if (!product) return;
  activePreviewId = product.id;
  const name = packageName(product);
  document.querySelector("#preview-title").textContent = name;
  document.querySelector("#preview-category").textContent = t("digitalService");
  document.querySelector("#preview-description").textContent = product.description[language];
  document.querySelector("#preview-meta").innerHTML = [formatDuration(product.seconds), "MP4", t("packageEyebrow")]
    .map((item) => `<span>${item}</span>`).join("");
  document.querySelector("#preview-price").textContent = formatPrice(product.price);
  document.querySelector("#preview-image").className = `preview-image package-art-${product.seconds}`;
  previewDialog.showModal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function showCheckout() {
  const totals = cart.reduce((result, item) => {
    const product = cartProduct(item);
    if (product) {
      const key = product.subscription ? "monthly" : "oneTime";
      result[key] += product.price * item.quantity;
    }
    return result;
  }, { oneTime: 0, monthly: 0 });
  const summary = cart.map((item) => {
    const product = cartProduct(item);
    const details = product?.subscription
      ? subscriptionDetails(product)
      : product?.custom ? customDetails(product.custom) : "";
    const amount = product
      ? `${formatPrice(product.price * item.quantity)}${product.subscription ? ` ${t("perMonthShort")}` : ""}`
      : "";
    return product
      ? `<p><span>${t("cartLine", { name: packageName(product), count: item.quantity })}${details ? `<br /><small>${details}</small>` : ""}</span><span>${amount}</span></p>`
      : "";
  }).join("");
  const totalsSummary = [
    totals.oneTime ? `<p><span>${t("oneTimeTotal")}</span><span>${formatPrice(totals.oneTime)}</span></p>` : "",
    totals.monthly ? `<p><span>${t("monthlyTotal")}</span><span>${formatPrice(totals.monthly)} ${t("perMonthShort")}</span></p>` : "",
  ].join("");
  const currencyNote = currency === "EGP"
    ? `<p class="currency-order-note">${t("currencyOrderNote", { rate: formatExchangeRate() })}</p>`
    : "";
  document.querySelector("#checkout-order").innerHTML = `${summary}${totalsSummary}${currencyNote}`;
  const orderLines = cart.map((item) => {
    const product = cartProduct(item);
    if (!product) return "";
    const amount = `${formatPrice(product.price * item.quantity)}${product.subscription ? ` ${t("perMonthShort")}` : ""}`;
    const line = `• ${packageName(product)} × ${item.quantity} — ${amount}`;
    const details = product.subscription ? subscriptionDetails(product) : product.custom ? customDetails(product.custom) : "";
    return details ? `${line}\n  ${details}` : line;
  }).filter(Boolean);
  const orderTotals = [
    totals.oneTime ? `${t("oneTimeTotal")}: ${formatPrice(totals.oneTime)}` : "",
    totals.monthly ? `${t("monthlyTotal")}: ${formatPrice(totals.monthly)} ${t("perMonthShort")}` : "",
  ].filter(Boolean);
  currentOrderText = [
    t("orderTextHeading"),
    ...orderLines,
    ...orderTotals,
    ...(currency === "EGP" ? [t("currencyOrderNote", { rate: formatExchangeRate() })] : []),
  ].join("\n");
  document.querySelector("#order-copy-status").textContent = "";
  document.querySelector("#order-copy-fallback").hidden = true;
  checkoutDialog.showModal();
}

async function copyOrderAndOpenMessenger() {
  const messengerWindow = window.open("https://m.me/ycut.prodution", "_blank", "noopener,noreferrer");
  if (messengerWindow) messengerWindow.opener = null;

  const fallback = document.querySelector("#order-copy-fallback");
  const status = document.querySelector("#order-copy-status");
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API is unavailable");
    await navigator.clipboard.writeText(currentOrderText);
    status.textContent = t("orderCopied");
    window.alert(t("orderCopyAlert"));
  } catch (error) {
    console.error("Could not copy order details to the clipboard:", error);
    fallback.value = currentOrderText;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    status.textContent = t("orderCopyFallback");
    window.alert(t("orderCopyFallbackAlert"));
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.querySelectorAll(".section-heading, .step-card, .cta-section").forEach((element) => {
    element.classList.add("reveal-on-scroll");
  });
  observeRevealTargets();
  applyLanguage();
  updateCart();
  updateCustomEstimate();
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

customForm.addEventListener("input", updateCustomEstimate);
customForm.addEventListener("change", updateCustomEstimate);
customForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addCustomPackage();
});
languageToggle.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
currencyToggle.addEventListener("click", () => {
  setCurrency(currency === "USD" ? "EGP" : "USD");
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
productGrid.addEventListener("click", (event) => {
  const preview = event.target.closest("[data-preview]");
  const addButton = event.target.closest("[data-add]");
  if (preview) openPreview(preview.dataset.preview);
  if (addButton) addToCart(addButton.dataset.add);
});
longProductGrid.addEventListener("click", (event) => {
  const preview = event.target.closest("[data-preview]");
  const addButton = event.target.closest("[data-add]");
  if (preview) openPreview(preview.dataset.preview);
  if (addButton) addToCart(addButton.dataset.add);
});
subscriptionGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-subscribe]");
  if (button) addSubscriptionToCart(button.dataset.subscribe);
});
cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
  updateCart();
});
cartToggle.addEventListener("click", () => setCartOpen(true));
document.querySelector("#cart-close").addEventListener("click", () => setCartOpen(false));
pageScrim.addEventListener("click", () => setCartOpen(false));
document.querySelector("#browse-from-cart").addEventListener("click", () => {
  setCartOpen(false);
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#checkout-button").addEventListener("click", showCheckout);
document.querySelector("#send-messenger-order").addEventListener("click", copyOrderAndOpenMessenger);
document.querySelector("#preview-add").addEventListener("click", () => {
  if (activePreviewId) addToCart(activePreviewId);
  previewDialog.close();
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  button.setAttribute("aria-label", isOpen ? (language === "ar" ? "فتح القائمة" : "Open menu") : (language === "ar" ? "إغلاق القائمة" : "Close menu"));
  document.querySelector("#primary-nav").classList.toggle("is-open", !isOpen);
});
document.querySelector("#primary-nav").addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  document.querySelector("#menu-toggle").setAttribute("aria-label", language === "ar" ? "فتح القائمة" : "Open menu");
  document.querySelector("#primary-nav").classList.remove("is-open");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (cartPanel.classList.contains("is-open")) {
    if (event.key === "Escape") setCartOpen(false);
    if (event.key === "Tab") {
      const focusable = [...cartPanel.querySelectorAll("button:not([disabled])")].filter((button) => !button.closest("[hidden]"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }
});

applyLanguage();
updateCustomEstimate();
updateCart();
if (loadCurrencyPreference() === "EGP") setCurrency("EGP", false);
