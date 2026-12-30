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
const MESSENGER_ORDER_URL = "https://m.me/ycut.production";

const translations = {
  en: {
    skipLink: "Skip to content", brandLabel: "Y-Cuts Production — Home",
    navLabel: "Main navigation", navHome: "Home", navPackages: "Packages", navLongVideos: "Long videos", navSubscriptions: "Monthly plans", navCustom: "Customize", navHow: "How it works", cart: "Cart",
    accountButton: "Sign in / My account", pointsShort: "PTS",
    languageLabel: "Switch language to Arabic", languageButton: "العربية",
    switchToEgp: "Switch currency to Egyptian pounds", switchToUsd: "Switch currency to U.S. dollars",
    switchToLightTheme: "Switch to Day Mode", switchToDarkTheme: "Switch to Night Mode",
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
    catalogDisclaimer: "Confirm project scope and final details directly in Messenger. EGP conversions use an approximate rate of 1 USD = {rate} EGP.",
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
    total: "Total", demoNote: "Order confirmation and payment details are finalized directly in Messenger.", checkout: "Review order",
    closePreview: "Close preview", packagePreview: "Package preview", addToCart: "Add to cart",
    previewDisclaimer: "Confirm the final service scope and delivery details directly in Messenger.",
    longEyebrow: "More room for your story", longTitle: "Long-form video packages",
    longDescription: "Need a longer edit? Choose a bundle for in-depth stories, events, and presentations.",
    longDisclaimer: "Confirm project scope and final details directly in Messenger. EGP conversions use an approximate rate of {rate} EGP per USD.",
    longForm: "Long form",
    subscriptionsEyebrow: "A consistent content rhythm",
    subscriptionsTitle: "Monthly video plans",
    subscriptionsDescription: "Choose a monthly allowance of 30-second edited videos, with a clear weekly limit.",
    subscriptionsDisclaimer: "Confirm plan availability, order terms, and payment details directly in Messenger. EGP conversions are approximate (1 USD = {rate} EGP).",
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
    checkoutCopy: "Review your order and enter your contact details. Order confirmation and payment details are finalized directly in Messenger.",
    firstName: "First name", lastName: "Last name", emailAddress: "Email address",
    customerPhone: "Phone / WhatsApp (optional)",
    copyOrderDetails: "1. Copy Order & Payment Details",
    copyOrderSuccess: "✓ Copied!",
    copyOrderFirst: "Copy the order details first",
    sendViaMessenger: "2. Send via Messenger",
    orderCopied: "Order details copied. Continue to step 2 to send your request.",
    orderCopyFallback: "Automatic copying was unavailable. Copy the order details below, then try again.",
    orderCopyFailed: "Could not copy the order details. Select and copy them from the text box below.",
    orderPaymentInstructions: "Payment instructions: Order confirmation and payment details will be finalized directly in Messenger.",
    orderCustomerFirstName: "First name", orderCustomerLastName: "Last name",
    orderCustomerEmail: "Email", orderCustomerPhone: "Phone / WhatsApp",
    orderDetailsHeading: "Order details",
    loyaltyBalance: "Loyalty points balance",
    pointsRuleNote: "Earn 10 points per 100 EGP of final spend; USD totals use the site's exchange rate.",
    pointsEarnedPreview: "You will earn +{points} points from this order.",
    pendingPaymentConfirmation: "+{points} points pending payment confirmation.",
    orderPending: "Pending",
    orderApproved: "Approved",
    orderRejected: "Rejected",
    signInToSubmitOrder: "Sign in to submit and track this order.",
    submittingOrder: "Submitting your order securely…",
    orderSubmitted: "Order submitted. Earned points are pending until payment is approved.",
    orderCopiedPending: "Details copied. Send the request in Messenger; points are added only after payment is approved.",
    messengerPopupBlocked: "Allow pop-ups to open Messenger and submit your order.",
    redeemPoints: "Redeem 100 points for 10% off (up to 10%)",
    signInForPoints: "Sign in or create an account to earn and redeem points.",
    signInToEarn: "Sign in to earn points",
    checkoutOriginalTotal: "Original total",
    checkoutPointsDiscount: "Points discount",
    checkoutFinalTotal: "Final total",
    orderPointsRedeemed: "Points redeemed",
    orderPointsEarned: "Points earned",
    accountEyebrow: "Y-Cuts account",
    accountTitle: "Sign in or create an account",
    accountAccessLabel: "Account access", accountPagesLabel: "Account pages",
    loginTab: "Sign in", signupTab: "Create account",
    passwordLabel: "Password (8 characters minimum)",
    loginAction: "Sign in", signupAction: "Create account",
    accountOverview: "My account", orderPointsHistory: "Order & points history",
    saveProfile: "Save profile", signOut: "Sign out",
    historyEmpty: "No orders or points activity yet.",
    historyOrder: "Order from {date}",
    historyPrice: "Final total: {price}",
    historyPoints: "Redeemed {redeemed} · earned {earned}",
    localAccountNote: "Your account, phone number, points, and order history are stored securely.",
    accountSaved: "Profile saved.",
    accountSignedIn: "Signed in successfully.",
    accountCreated: "Account created. You are signed in.",
    accountSignedOut: "You have signed out.",
    accountErrorInvalidName: "Enter your first and last name.",
    accountErrorInvalidEmail: "Enter a valid email address.",
    accountErrorInvalidPhone: "Phone number must be 32 characters or fewer.",
    accountErrorShortPassword: "Use a password with at least 8 characters.",
    accountErrorLongPassword: "Use a password of no more than 128 characters.",
    accountErrorDuplicateEmail: "An account with this email already exists. Sign in instead.",
    accountErrorCredentials: "Email or password is incorrect.",
    accountErrorSecureContext: "Secure password hashing is unavailable. Open the site over HTTPS or localhost.",
    accountErrorCorrupt: "Saved account data is unreadable. Clear this site's local account data to continue.",
    accountErrorUnsupported: "Saved account data has an unsupported format.",
    accountErrorInsufficientPoints: "Your points balance changed. Refresh the order total.",
    accountErrorSignInRequired: "Sign in again to continue with loyalty points.",
    accountErrorInvalidOrder: "The cart could not be validated. Please review your order.",
    accountErrorInvalidPoints: "The points redemption request is invalid.",
    accountErrorServerConfig: "The SESSION_SECRET must contain at least 32 characters.",
    accountErrorNetwork: "Could not reach the account service. Check your connection and try again.",
    accountErrorServer: "The account service returned an invalid response. Please try again.",
    accountErrorGeneric: "The account could not be updated. Please try again.",
    adminError: "Admin authentication failed or is not configured. Set ADMIN_PASSWORD to a strong secret (16+ characters).",
    orderCopiedNoAccount: "Order details copied. Sign in to submit this order and track its status.",
    signInForRewards: "Sign in to earn and redeem loyalty points.",
    orderFallbackLabel: "Order details to copy manually",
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
    accountButton: "تسجيل الدخول / حسابي", pointsShort: "نقطة",
    languageLabel: "تغيير اللغة إلى الإنجليزية", languageButton: "English",
    switchToEgp: "تغيير العملة إلى الجنيه المصري", switchToUsd: "تغيير العملة إلى الدولار الأمريكي",
    switchToLightTheme: "التبديل إلى الوضع النهاري", switchToDarkTheme: "التبديل إلى الوضع الليلي",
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
    catalogDisclaimer: "يتم تأكيد نطاق المشروع والتفاصيل النهائية مباشرة عبر ماسنجر. التحويل إلى الجنيه تقريبي (١ دولار = {rate} جنيه).",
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
    total: "الإجمالي", demoNote: "يتم تأكيد الطلب وتفاصيل الدفع مباشرة عبر ماسنجر.", checkout: "مراجعة الطلب",
    closePreview: "إغلاق المعاينة", packagePreview: "معاينة الباقة", addToCart: "أضف إلى السلة",
    previewDisclaimer: "يتم تأكيد نطاق الخدمة النهائي وتفاصيل التسليم مباشرة عبر ماسنجر.",
    longEyebrow: "مساحة أكبر لقصتك", longTitle: "باقات الفيديو الطويل",
    longDescription: "تحتاج مونتاجاً أطول؟ اختر باقة تناسب القصص المتعمقة والفعاليات والعروض.",
    longDisclaimer: "يتم تأكيد نطاق المشروع والتفاصيل النهائية مباشرة عبر ماسنجر. التحويل إلى الجنيه تقريبي: {rate} جنيه لكل دولار.",
    longForm: "فيديو طويل",
    subscriptionsEyebrow: "وتيرة مستمرة للمحتوى",
    subscriptionsTitle: "اشتراكات الفيديو الشهرية",
    subscriptionsDescription: "اختر رصيداً شهرياً من فيديوهات المونتاج لمدة ٣٠ ثانية، مع حد أسبوعي واضح.",
    subscriptionsDisclaimer: "يتم تأكيد توفر الاشتراك وشروط الطلب وتفاصيل الدفع مباشرة عبر ماسنجر. التحويل إلى الجنيه تقريبي (١ دولار = {rate} جنيه).",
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
    checkoutCopy: "راجع طلبك وأدخل بيانات التواصل المطلوبة. يتم تأكيد الطلب وتفاصيل الدفع مباشرة عبر ماسنجر.",
    firstName: "الاسم الأول", lastName: "الاسم الثاني", emailAddress: "البريد الإلكتروني",
    customerPhone: "رقم الهاتف / واتساب (اختياري)",
    copyOrderDetails: "١. نسخ تفاصيل الطلب والدفع",
    copyOrderSuccess: "✓ تم النسخ!",
    copyOrderFirst: "انسخ التفاصيل أولاً",
    sendViaMessenger: "٢. إرسال الطلب عبر ماسنجر",
    orderCopied: "تم نسخ تفاصيل الطلب. انتقل للخطوة الثانية لإرسال طلبك.",
    orderCopyFallback: "تعذر النسخ التلقائي. انسخ تفاصيل الطلب أدناه ثم حاول مرة أخرى.",
    orderCopyFailed: "تعذر نسخ تفاصيل الطلب. حدّد النص في المربع أدناه وانسخه.",
    orderPaymentInstructions: "تعليمات الدفع: يتم تأكيد الطلب وتفاصيل الدفع مباشرة عبر محادثة ماسنجر.",
    orderCustomerFirstName: "الاسم الأول", orderCustomerLastName: "الاسم الثاني",
    orderCustomerEmail: "البريد الإلكتروني", orderCustomerPhone: "رقم الهاتف / واتساب",
    orderDetailsHeading: "تفاصيل الطلب",
    loyaltyBalance: "رصيد النقاط",
    pointsRuleNote: "تكسب ١٠ نقاط عن كل ١٠٠ جنيه من إجمالي الطلب النهائي، ويُحوّل الدولار بسعر الموقع.",
    pointsEarnedPreview: "ستحصل على +{points} نقطة من هذا الطلب.",
    pendingPaymentConfirmation: "+{points} نقطة بانتظار تأكيد الدفع.",
    orderPending: "قيد الانتظار",
    orderApproved: "تمت الموافقة",
    orderRejected: "مرفوض",
    signInToSubmitOrder: "سجّل الدخول لإرسال الطلب ومتابعته.",
    submittingOrder: "جارٍ إرسال طلبك بشكل آمن…",
    orderSubmitted: "تم إرسال الطلب. النقاط المكتسبة معلّقة حتى الموافقة على الدفع.",
    orderCopiedPending: "تم نسخ التفاصيل. أرسل الطلب عبر ماسنجر؛ لن تُضاف النقاط إلا بعد الموافقة على الدفع.",
    messengerPopupBlocked: "اسمح بالنوافذ المنبثقة لفتح ماسنجر وإرسال طلبك.",
    redeemPoints: "استبدل ١٠٠ نقطة بخصم ١٠٪ (بحد أقصى ١٠٪)",
    signInForPoints: "سجّل الدخول أو أنشئ حساباً لكسب النقاط واستبدالها.",
    signInToEarn: "سجّل الدخول لكسب النقاط",
    checkoutOriginalTotal: "السعر الأصلي",
    checkoutPointsDiscount: "خصم النقاط",
    checkoutFinalTotal: "السعر النهائي",
    orderPointsRedeemed: "النقاط المستبدلة",
    orderPointsEarned: "النقاط المكتسبة",
    accountEyebrow: "حساب Y-Cuts",
    accountTitle: "سجّل الدخول أو أنشئ حساباً",
    accountAccessLabel: "خيارات الحساب", accountPagesLabel: "صفحات الحساب",
    loginTab: "تسجيل الدخول", signupTab: "إنشاء حساب",
    passwordLabel: "كلمة المرور (٨ أحرف على الأقل)",
    loginAction: "تسجيل الدخول", signupAction: "إنشاء حساب",
    accountOverview: "حسابي", orderPointsHistory: "سجل الطلبات والنقاط",
    saveProfile: "حفظ البيانات", signOut: "تسجيل الخروج",
    historyEmpty: "لا توجد طلبات أو أنشطة نقاط بعد.",
    historyOrder: "طلب بتاريخ {date}",
    historyPrice: "الإجمالي النهائي: {price}",
    historyPoints: "استُبدل {redeemed} · كُسب {earned}",
    localAccountNote: "تُحفظ بيانات الحساب ورقم الهاتف والنقاط وسجل الطلبات في قاعدة بيانات آمنة.",
    accountSaved: "تم حفظ بيانات الحساب.",
    accountSignedIn: "تم تسجيل الدخول بنجاح.",
    accountCreated: "تم إنشاء الحساب وتسجيل الدخول.",
    accountSignedOut: "تم تسجيل الخروج.",
    accountErrorInvalidName: "أدخل الاسم الأول واسم العائلة.",
    accountErrorInvalidEmail: "أدخل بريداً إلكترونياً صالحاً.",
    accountErrorInvalidPhone: "يجب ألا يتجاوز رقم الهاتف ٣٢ حرفاً.",
    accountErrorShortPassword: "استخدم كلمة مرور من ٨ أحرف على الأقل.",
    accountErrorLongPassword: "يجب ألا تتجاوز كلمة المرور ١٢٨ حرفاً.",
    accountErrorDuplicateEmail: "يوجد حساب بهذا البريد. سجّل الدخول بدلاً من ذلك.",
    accountErrorCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    accountErrorSecureContext: "تعذر تشغيل تشفير كلمة المرور. افتح الموقع عبر HTTPS أو localhost.",
    accountErrorCorrupt: "تعذرت قراءة بيانات الحساب المحفوظة. امسح بيانات الحساب المحلية لهذا الموقع للمتابعة.",
    accountErrorUnsupported: "تنسيق بيانات الحساب المحفوظة غير مدعوم.",
    accountErrorInsufficientPoints: "تغيّر رصيد نقاطك. حدّث إجمالي الطلب.",
    accountErrorSignInRequired: "سجّل الدخول مجدداً للمتابعة باستخدام نقاط الولاء.",
    accountErrorInvalidOrder: "تعذّر التحقق من السلة. راجع طلبك وحاول مرة أخرى.",
    accountErrorInvalidPoints: "طلب استبدال النقاط غير صالح.",
    accountErrorServerConfig: "يجب ألا يقل طول SESSION_SECRET عن ٣٢ حرفاً.",
    accountErrorNetwork: "تعذّر الاتصال بخدمة الحساب. تحقق من اتصالك وحاول مرة أخرى.",
    accountErrorServer: "استجابت خدمة الحساب بشكل غير صالح. حاول مرة أخرى.",
    accountErrorGeneric: "تعذر تحديث الحساب. حاول مرة أخرى.",
    adminError: "تعذرت مصادقة المدير أو لم يتم إعدادها. اضبط ADMIN_PASSWORD بكلمة قوية (١٦ حرفاً على الأقل).",
    orderCopiedNoAccount: "نُسخت تفاصيل الطلب. سجّل الدخول لإرسال هذا الطلب ومتابعة حالته.",
    signInForRewards: "سجّل الدخول لكسب نقاط الولاء واستبدالها.",
    orderFallbackLabel: "تفاصيل الطلب للنسخ اليدوي",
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
const themeToggle = document.querySelector("#theme-toggle");
const customForm = document.querySelector("#custom-package-form");
const accountService = window.YCutsAccountService;
const accountToggle = document.querySelector("#account-toggle");
const accountPoints = document.querySelector("#account-points");
const accountDialog = document.querySelector("#account-dialog");
const accountAuthView = document.querySelector("#account-auth-view");
const accountDashboard = document.querySelector("#account-dashboard");
const accountAuthForm = document.querySelector("#account-auth-form");
const accountNameFields = document.querySelector("#account-name-fields");
const checkoutCustomerForm = document.querySelector("#checkout-customer-form");
const checkoutLoyaltyAccount = document.querySelector("#checkout-loyalty-account");
const checkoutLoyaltyAnonymous = document.querySelector("#checkout-loyalty-anonymous");
const redeemPointsInput = document.querySelector("#redeem-points");

let selectedCategory = "all";
let language = loadLanguage();
let currency = "USD";
let cart = loadCart();
let activePreviewId = null;
let toastTimer;
let customPackageSequence = 0;
let accountMode = "login";
let checkoutCartSignature = null;
let checkoutOrderId = null;
let checkoutOwnerId = null;
let checkoutConfirmed = false;
let checkoutQuote = null;

function loadLanguage() {
  try {
    return localStorage.getItem("ycuts-language") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function loadThemePreference() {
  try {
    return localStorage.getItem("ycuts-theme") === "light" ? "light" : "dark";
  } catch (error) {
    console.error("Could not read the theme preference:", error);
    return "dark";
  }
}

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  document.body.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#F8FAFC" : "#050B14";
  themeToggle.setAttribute("aria-label", t(theme === "dark" ? "switchToLightTheme" : "switchToDarkTheme"));
  themeToggle.title = t(theme === "dark" ? "switchToLightTheme" : "switchToDarkTheme");
  if (!persist) return;
  try {
    localStorage.setItem("ycuts-theme", theme);
  } catch (error) {
    console.error("Could not save the theme preference:", error);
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

function translate(locale, key, values = {}) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    translations[locale][key] || key,
  );
}

function t(key, values = {}) {
  return translate(language, key, values);
}

function accountErrorMessage(error) {
  const keys = {
    invalidName: "accountErrorInvalidName",
    invalidEmail: "accountErrorInvalidEmail",
    invalidPhone: "accountErrorInvalidPhone",
    shortPassword: "accountErrorShortPassword",
    longPassword: "accountErrorLongPassword",
    duplicateEmail: "accountErrorDuplicateEmail",
    credentials: "accountErrorCredentials",
    secureContext: "accountErrorSecureContext",
    corruptStore: "accountErrorCorrupt",
    unsupportedStore: "accountErrorUnsupported",
    insufficientPoints: "accountErrorInsufficientPoints",
    signInRequired: "accountErrorSignInRequired",
    invalidOrder: "accountErrorInvalidOrder",
    invalidPoints: "accountErrorInvalidPoints",
    serverConfig: "accountErrorServerConfig",
    networkError: "accountErrorNetwork",
    serverError: "accountErrorServer",
    admin_credentials: "adminError",
    admin_config: "adminError",
  };
  if (keys[error?.code]) return t(keys[error.code]);
  if (error?.detail) return error.detail;
  console.error("Account operation failed:", error);
  return t("accountErrorGeneric");
}

function formatPriceForLanguage(price, locale) {
  const displayPrice = currency === "EGP" ? price * USD_TO_EGP_RATE : price;
  const hasFractionalAmount = Math.abs(displayPrice - Math.round(displayPrice)) >= 0.01;
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: hasFractionalAmount ? 2 : 0,
    maximumFractionDigits: hasFractionalAmount ? 2 : 0,
  }).format(displayPrice);
}

function formatPrice(price) {
  return formatPriceForLanguage(price, language);
}

function numberLocale(locale) {
  return locale === "ar" ? "ar-EG" : locale;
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

function formatDuration(seconds, locale = language) {
  const minutes = seconds / 60;
  if (Number.isInteger(minutes) && minutes >= 1) {
    const localizedMinutes = new Intl.NumberFormat(numberLocale(locale)).format(minutes);
    return translate(locale, "minuteDuration", { minutes: localizedMinutes });
  }
  const localizedSeconds = new Intl.NumberFormat(numberLocale(locale)).format(seconds);
  return translate(locale, "duration", { seconds: localizedSeconds });
}

function packageName(product, locale = language) {
  if (product.subscription) return translate(locale, product.nameKey);
  if (product.custom) {
    const minutes = new Intl.NumberFormat(numberLocale(locale)).format(product.custom.minutes);
    return translate(locale, "customPackageName", { minutes });
  }
  return formatDuration(product.seconds, locale);
}

function subscriptionDetails(plan, locale = language) {
  return translate(locale, "subscriptionCartDetails", {
    videos: new Intl.NumberFormat(numberLocale(locale)).format(plan.videosPerMonth),
    weekly: new Intl.NumberFormat(numberLocale(locale)).format(plan.weeklyLimit),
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
  const themeAction = document.documentElement.dataset.theme === "dark"
    ? "switchToLightTheme"
    : "switchToDarkTheme";
  themeToggle.setAttribute("aria-label", t(themeAction));
  themeToggle.title = t(themeAction);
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
    <article class="product-card" data-id="${product.id}">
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
    <article class="subscription-card${plan.featured ? " is-featured" : ""}">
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
}

const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const supportsFinePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;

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

function cartSignature() {
  return JSON.stringify(cart.map(({ id, quantity, custom }) => ({
    id,
    quantity,
    custom: custom || null,
  })).sort((left, right) => left.id.localeCompare(right.id)));
}

function saveCheckoutOrderId(signature, orderId, ownerId = null) {
  try {
    localStorage.setItem("ycuts-active-order-v1", JSON.stringify({ cartSignature: signature, orderId, ownerId }));
  } catch (error) {
    console.error("Could not save the pending checkout identifier:", error);
  }
}

function checkoutIdForCart(signature) {
  try {
    const saved = JSON.parse(localStorage.getItem("ycuts-active-order-v1") || "null");
    if (saved?.cartSignature === signature && typeof saved.orderId === "string") {
      checkoutOwnerId = typeof saved.ownerId === "string" ? saved.ownerId : null;
      return saved.orderId;
    }
  } catch (error) {
    console.error("Could not read the pending checkout identifier:", error);
  }
  const orderId = accountService.createOrderId();
  checkoutOwnerId = null;
  saveCheckoutOrderId(signature, orderId);
  return orderId;
}

function updateCart() {
  const signature = cartSignature();
  if (signature !== checkoutCartSignature) {
    checkoutCartSignature = signature;
    checkoutOrderId = checkoutIdForCart(signature);
    checkoutConfirmed = false;
    checkoutQuote = null;
    redeemPointsInput.checked = false;
  }
  resetCheckoutProgress();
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

function customDetails(custom, locale = language) {
  const format = translate(locale, `formatDetail${custom.format[0].toUpperCase()}${custom.format.slice(1)}`);
  const resolution = translate(locale, custom.resolution === "4k" ? "resolutionDetail4k" : "resolutionDetail1080");
  const style = translate(locale, `styleDetail${custom.style[0].toUpperCase()}${custom.style.slice(1)}`);
  const extras = [
    custom.captions ? translate(locale, "extraCaptions") : "",
    custom.graphics ? translate(locale, "extraGraphics") : "",
    custom.rush ? translate(locale, "extraRush") : "",
  ].filter(Boolean);
  return translate(locale, "customCartDetails", {
    minutes: new Intl.NumberFormat(numberLocale(locale)).format(custom.minutes),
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

function formatCount(value) {
  return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(value);
}

function setAccountMode(mode) {
  accountMode = mode;
  const isSignup = mode === "signup";
  accountNameFields.hidden = !isSignup;
  accountNameFields.querySelectorAll("input").forEach((input) => {
    input.required = isSignup && input.id !== "account-phone";
  });
  document.querySelector("#account-password").autocomplete = isSignup ? "new-password" : "current-password";
  document.querySelector("#account-submit").textContent = t(isSignup ? "signupAction" : "loginAction");
  document.querySelector("#account-login-mode").classList.toggle("is-selected", !isSignup);
  document.querySelector("#account-login-mode").setAttribute("aria-selected", String(!isSignup));
  document.querySelector("#account-signup-mode").classList.toggle("is-selected", isSignup);
  document.querySelector("#account-signup-mode").setAttribute("aria-selected", String(isSignup));
  document.querySelector("#account-auth-status").textContent = "";
}

function renderAccountHistory() {
  const historyList = document.querySelector("#account-history-list");
  const emptyMessage = document.querySelector("#account-history-empty");
  let history;
  try {
    history = accountService.getHistory();
  } catch (error) {
    document.querySelector("#account-profile-status").textContent = accountErrorMessage(error);
    return;
  }
  historyList.replaceChildren();
  emptyMessage.hidden = history.length > 0;
  history.forEach((order) => {
    const card = document.createElement("article");
    card.className = "account-history-entry";
    const heading = document.createElement("h4");
    const date = new Date(order.createdAt);
    const dateText = Number.isNaN(date.getTime())
      ? "—"
      : new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium" }).format(date);
    heading.textContent = t("historyOrder", { date: dateText });
    const status = document.createElement("span");
    status.className = `account-order-status is-${order.status || "pending"}`;
    status.textContent = t({
      pending: "orderPending",
      approved: "orderApproved",
      rejected: "orderRejected",
    }[order.status] || "orderPending");
    const items = document.createElement("p");
    items.textContent = (order.items || []).map((item) => `${item.name} × ${formatCount(item.quantity)}`).join(" · ");
    const total = document.createElement("p");
    total.textContent = t("historyPrice", { price: formatPrice(order.finalTotalUsd) });
    const points = document.createElement("p");
    points.textContent = order.status === "pending"
      ? t("pendingPaymentConfirmation", { points: formatCount(order.pointsEarned) })
      : t("historyPoints", {
        redeemed: formatCount(order.pointsRedeemed),
        earned: formatCount(order.status === "approved" ? order.pointsEarned : 0),
      });
    card.append(heading, status, items, total, points);
    historyList.append(card);
  });
}

function refreshAccountUI({ profile: suppliedProfile, fillCheckout = false } = {}) {
  let profile = suppliedProfile;
  if (profile === undefined) {
    try {
      profile = accountService.getCurrentProfile();
    } catch (error) {
      profile = null;
      document.querySelector("#account-auth-status").textContent = accountErrorMessage(error);
    }
  }
  const isSignedIn = Boolean(profile);
  accountAuthView.hidden = isSignedIn;
  accountDashboard.hidden = !isSignedIn;
  accountPoints.hidden = !isSignedIn;
  if (!isSignedIn) return null;

  document.querySelector("#account-points-value").textContent = formatCount(profile.points);
  document.querySelector("#account-dashboard-points").textContent = formatCount(profile.points);
  document.querySelector("#account-display-name").textContent = `${profile.firstName} ${profile.lastName}`;
  document.querySelector("#account-display-email").textContent = profile.email;
  document.querySelector("#profile-first-name").value = profile.firstName;
  document.querySelector("#profile-last-name").value = profile.lastName;
  document.querySelector("#profile-phone").value = profile.phone;
  document.querySelector("#account-profile-status").textContent = "";
  renderAccountHistory();
  if (fillCheckout && !checkoutConfirmed) {
    document.querySelector("#checkout-first-name").value = profile.firstName;
    document.querySelector("#checkout-last-name").value = profile.lastName;
    document.querySelector("#checkout-email").value = profile.email;
    document.querySelector("#checkout-phone").value = profile.phone;
    updateCheckoutPricing(profile);
  }
  return profile;
}

async function openAccountDialog() {
  setAccountMode("login");
  if (!accountDialog.open) accountDialog.showModal();
  try {
    const profile = await accountService.refresh();
    refreshAccountUI({ profile });
  } catch (error) {
    document.querySelector("#account-auth-status").textContent = accountErrorMessage(error);
  }
}

function setAccountPage(page) {
  const isHistory = page === "history";
  document.querySelector("#account-overview-panel").hidden = isHistory;
  document.querySelector("#account-history-panel").hidden = !isHistory;
  document.querySelector("#account-overview-tab").classList.toggle("is-selected", !isHistory);
  document.querySelector("#account-overview-tab").setAttribute("aria-selected", String(!isHistory));
  document.querySelector("#account-history-tab").classList.toggle("is-selected", isHistory);
  document.querySelector("#account-history-tab").setAttribute("aria-selected", String(isHistory));
  if (isHistory) renderAccountHistory();
}

function updateCheckoutLoyalty(profile, quote) {
  const isSignedIn = Boolean(profile);
  checkoutLoyaltyAccount.hidden = !isSignedIn;
  checkoutLoyaltyAnonymous.hidden = isSignedIn;
  if (!isSignedIn) {
    redeemPointsInput.checked = false;
    return;
  }
  document.querySelector("#checkout-points-balance").textContent = formatCount(profile.points);
  const redeemOption = document.querySelector("#redeem-points-option");
  const canRedeem = profile.points >= 100 && !checkoutConfirmed;
  redeemOption.hidden = !canRedeem;
  redeemPointsInput.disabled = checkoutConfirmed || !canRedeem;
  if (!canRedeem) redeemPointsInput.checked = false;
  const points = quote?.pointsEarned ?? 0;
  document.querySelector("#points-earned-preview").textContent = t("pointsEarnedPreview", {
    points: formatCount(points),
  });
}

function restoreConfirmedCheckout(profile) {
  if (!profile || checkoutConfirmed || !checkoutOrderId) return;
  try {
    const order = accountService.getHistory().find((entry) => entry.id === checkoutOrderId);
    if (!order) return;
    checkoutConfirmed = true;
    checkoutOwnerId = profile.id;
    saveCheckoutOrderId(checkoutCartSignature, checkoutOrderId, checkoutOwnerId);
    checkoutQuote = {
      subtotalUsd: order.originalTotalUsd,
      discountUsd: order.discountUsd,
      finalTotalUsd: order.finalTotalUsd,
      pointsRedeemed: order.pointsRedeemed,
      pointsEarned: order.pointsEarned,
    };
    document.querySelector("#checkout-first-name").value = order.contact?.firstName || "";
    document.querySelector("#checkout-last-name").value = order.contact?.lastName || "";
    document.querySelector("#checkout-email").value = order.contact?.email || "";
    document.querySelector("#checkout-phone").value = order.contact?.phone || "";
  } catch (error) {
    document.querySelector("#order-copy-status").textContent = accountErrorMessage(error);
  }
}

async function showCheckout() {
  if (checkoutDialog.open) return;
  if (!checkoutOrderId) checkoutOrderId = checkoutIdForCart(cartSignature());
  checkoutDialog.showModal();
  let profile;
  let accountLoadError = "";
  try {
    profile = await accountService.refresh();
    refreshAccountUI({ profile });
  } catch (error) {
    profile = accountService.getCurrentProfile();
    accountLoadError = accountErrorMessage(error);
  }
  const profileId = profile?.id || null;
  if (checkoutOwnerId !== profileId && (checkoutOwnerId || checkoutConfirmed)) {
    checkoutOrderId = accountService.createOrderId();
    saveCheckoutOrderId(cartSignature(), checkoutOrderId);
    checkoutOwnerId = null;
    checkoutConfirmed = false;
    checkoutQuote = null;
  }
  restoreConfirmedCheckout(profile);
  if (profile && !checkoutConfirmed) {
    document.querySelector("#checkout-first-name").value = profile.firstName;
    document.querySelector("#checkout-last-name").value = profile.lastName;
    document.querySelector("#checkout-email").value = profile.email;
    document.querySelector("#checkout-phone").value = profile.phone;
  }
  renderCheckoutItems();
  resetCheckoutProgress();
  updateCheckoutPricing(profile);
  if (accountLoadError) document.querySelector("#order-copy-status").textContent = accountLoadError;
  if (profile && !checkoutConfirmed) {
    try {
      await updateCheckoutQuoteFromServer();
    } catch (error) {
      document.querySelector("#order-copy-status").textContent = accountErrorMessage(error);
    }
  }
}

function cartTotals() {
  return cart.reduce((result, item) => {
    const product = cartProduct(item);
    if (product) result[product.subscription ? "monthly" : "oneTime"] += product.price * item.quantity;
    return result;
  }, { oneTime: 0, monthly: 0 });
}

function checkoutItemsForApi() {
  return cart.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    ...(item.custom ? { custom: item.custom } : {}),
  }));
}

async function updateCheckoutQuoteFromServer() {
  const result = await accountService.quoteRemote(
    checkoutItemsForApi(),
    redeemPointsInput.checked ? 100 : 0,
  );
  checkoutQuote = {
    ...result.quote,
    pointsEarned: accountService.calculatePoints(result.quote.finalTotalUsd, USD_TO_EGP_RATE),
  };
  refreshAccountUI({ profile: result.profile });
  updateCheckoutLoyalty(result.profile, checkoutQuote);
  renderCheckoutPriceRows(cartTotals(), checkoutQuote);
  return { profile: result.profile, quote: checkoutQuote };
}

function renderCheckoutItems() {
  document.querySelector("#checkout-order").innerHTML = cart.map((item) => {
    const product = cartProduct(item);
    if (!product) return "";
    const details = product.subscription
      ? subscriptionDetails(product)
      : product.custom ? customDetails(product.custom) : "";
    const amount = `${formatPrice(product.price * item.quantity)}${product.subscription ? ` ${t("perMonthShort")}` : ""}`;
    return `<p><span>${t("cartLine", { name: packageName(product), count: item.quantity })}${details ? `<br /><small>${details}</small>` : ""}</span><span>${amount}</span></p>`;
  }).join("");
}

function updateCheckoutPricing(profile) {
  const currentProfile = profile === undefined ? accountService.getCurrentProfile() : profile;
  const totals = cartTotals();
  const subtotalUsd = totals.oneTime + totals.monthly;
  if (checkoutConfirmed && checkoutQuote) {
    updateCheckoutLoyalty(currentProfile, checkoutQuote);
    renderCheckoutPriceRows(totals, checkoutQuote);
    return checkoutQuote;
  }
  const quote = accountService.quoteOrder(subtotalUsd, currentProfile?.points || 0, Boolean(currentProfile && redeemPointsInput.checked));
  checkoutQuote = {
    ...quote,
    pointsEarned: accountService.calculatePoints(quote.finalTotalUsd, USD_TO_EGP_RATE),
  };
  updateCheckoutLoyalty(currentProfile, checkoutQuote);
  renderCheckoutPriceRows(totals, checkoutQuote);
  return checkoutQuote;
}

function renderCheckoutPriceRows(totals, quote) {
  const rows = [
    totals.oneTime ? `<p><span>${t("oneTimeTotal")}</span><strong>${formatPrice(totals.oneTime)}</strong></p>` : "",
    totals.monthly ? `<p><span>${t("monthlyTotal")}</span><strong>${formatPrice(totals.monthly)} ${t("perMonthShort")}</strong></p>` : "",
    `<p><span>${t("checkoutOriginalTotal")}</span><strong>${formatPrice(quote.subtotalUsd)}</strong></p>`,
    `<p class="checkout-discount-row"><span>${t("checkoutPointsDiscount")}</span><strong>− ${formatPrice(quote.discountUsd)}</strong></p>`,
    `<p class="checkout-final-row"><span>${t("checkoutFinalTotal")}</span><strong>${formatPrice(quote.finalTotalUsd)}</strong></p>`,
  ].filter(Boolean);
  document.querySelector("#checkout-pricing").innerHTML = rows.join("");
}

function buildArabicOrderText(profile) {
  const contact = {
    firstName: document.querySelector("#checkout-first-name").value.trim().replace(/\s+/g, " "),
    lastName: document.querySelector("#checkout-last-name").value.trim().replace(/\s+/g, " "),
    email: document.querySelector("#checkout-email").value.trim(),
    phone: document.querySelector("#checkout-phone").value.trim().replace(/\s+/g, " "),
  };
  const quote = checkoutQuote || updateCheckoutPricing(profile);
  const orderLines = cart.map((item) => {
    const product = cartProduct(item);
    if (!product) return "";
    const count = new Intl.NumberFormat("ar-EG").format(item.quantity);
    const amount = `${formatPriceForLanguage(product.price * item.quantity, "ar")}${product.subscription ? ` ${translate("ar", "perMonthShort")}` : ""}`;
    const line = `• ${packageName(product, "ar")} × ${count} — ${amount}`;
    const details = product.subscription
      ? subscriptionDetails(product, "ar")
      : product.custom ? customDetails(product.custom, "ar") : "";
    return details ? `${line}\n  ${details}` : line;
  }).filter(Boolean);
  const pointsEarned = accountService.calculatePoints(quote.finalTotalUsd, USD_TO_EGP_RATE);
  return [
    translate("ar", "orderTextHeading"),
    `${translate("ar", "orderCustomerFirstName")}: ${contact.firstName}`,
    `${translate("ar", "orderCustomerLastName")}: ${contact.lastName}`,
    `${translate("ar", "orderCustomerEmail")}: ${contact.email}`,
    contact.phone ? `${translate("ar", "orderCustomerPhone")}: ${contact.phone}` : "",
    "",
    translate("ar", "orderDetailsHeading"),
    ...orderLines,
    `${translate("ar", "checkoutOriginalTotal")}: ${formatPriceForLanguage(quote.subtotalUsd, "ar")}`,
    `${translate("ar", "orderPointsRedeemed")}: ${new Intl.NumberFormat("ar-EG").format(quote.pointsRedeemed)}`,
    `${translate("ar", "checkoutPointsDiscount")}: ${formatPriceForLanguage(quote.discountUsd, "ar")}`,
    `${translate("ar", "checkoutFinalTotal")}: ${formatPriceForLanguage(quote.finalTotalUsd, "ar")}`,
    profile ? `${translate("ar", "pendingPaymentConfirmation", { points: new Intl.NumberFormat("ar-EG").format(pointsEarned) })} (${translate("ar", "orderPending")})` : "",
    currency === "EGP" ? translate("ar", "currencyOrderNote", { rate: new Intl.NumberFormat("ar-EG").format(USD_TO_EGP_RATE) }) : "",
    "",
    translate("ar", "orderPaymentInstructions"),
    !profile ? translate("ar", "signInForRewards") : "",
  ].filter((line, index, lines) => line !== "" || (index > 0 && lines[index - 1] !== "")).join("\n");
}

function resetCheckoutProgress() {
  const copyButton = document.querySelector("#copy-order-details");
  const messengerButton = document.querySelector("#send-messenger-order");
  copyButton.textContent = t("copyOrderDetails");
  copyButton.classList.remove("is-copied");
  messengerButton.dataset.submitting = "false";
  messengerButton.setAttribute("aria-disabled", "true");
  messengerButton.setAttribute("tabindex", "-1");
  messengerButton.setAttribute("title", t("copyOrderFirst"));
  messengerButton.classList.add("is-disabled");
  checkoutCustomerForm.querySelectorAll("input").forEach((input) => {
    input.disabled = checkoutConfirmed;
  });
  redeemPointsInput.disabled = checkoutConfirmed;
  document.querySelector("#order-copy-status").textContent = "";
  const fallback = document.querySelector("#order-copy-fallback");
  fallback.hidden = true;
  fallback.value = "";
}

function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.insetInlineStart = "-9999px";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    return typeof document.execCommand === "function" && document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

async function copyOrderDetails() {
  if (!checkoutCustomerForm.reportValidity()) return;
  const copyButton = document.querySelector("#copy-order-details");
  const messengerButton = document.querySelector("#send-messenger-order");
  const fallback = document.querySelector("#order-copy-fallback");
  const status = document.querySelector("#order-copy-status");
  if (copyButton.disabled) return;
  copyButton.disabled = true;
  let profile = null;
  try {
    profile = accountService.getCurrentProfile();
    const quote = updateCheckoutPricing(profile);
    const orderText = buildArabicOrderText(profile);
    let copied = false;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API is unavailable");
      await navigator.clipboard.writeText(orderText);
      copied = true;
    } catch (error) {
      console.warn("Clipboard API failed; trying the textarea fallback:", error);
    }
    if (!copied) {
      try {
        copied = copyWithTextarea(orderText);
      } catch (error) {
        console.error("Could not copy order details with the textarea fallback:", error);
      }
    }
    if (!copied) {
      fallback.value = orderText;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = t("orderCopyFailed");
      return;
    }

    copyButton.textContent = t("copyOrderSuccess");
    copyButton.classList.add("is-copied");
    messengerButton.setAttribute("aria-disabled", "false");
    messengerButton.removeAttribute("tabindex");
    messengerButton.removeAttribute("title");
    messengerButton.classList.remove("is-disabled");
    fallback.hidden = true;
    status.textContent = profile ? t("orderCopiedPending") : t("orderCopiedNoAccount");
  } catch (error) {
    status.textContent = accountErrorMessage(error);
  } finally {
    copyButton.disabled = false;
  }
}

async function submitMessengerOrder(event) {
  event.preventDefault();
  const link = event.currentTarget;
  const status = document.querySelector("#order-copy-status");
  if (link.getAttribute("aria-disabled") === "true" || link.dataset.submitting === "true") return;
  if (!checkoutCustomerForm.reportValidity()) return;
  const profile = accountService.getCurrentProfile();
  if (!profile) {
    status.textContent = t("signInToSubmitOrder");
    openAccountDialog();
    return;
  }
  const messengerWindow = window.open("about:blank", "_blank");
  if (!messengerWindow) {
    status.textContent = t("messengerPopupBlocked");
    return;
  }
  messengerWindow.opener = null;
  link.dataset.submitting = "true";
  link.setAttribute("aria-disabled", "true");
  link.classList.add("is-disabled");
  status.textContent = t("submittingOrder");
  try {
    const quote = checkoutQuote || updateCheckoutPricing(profile);
    const result = await accountService.submitOrder({
      id: checkoutOrderId,
      pointsRedeemed: quote.pointsRedeemed,
      items: checkoutItemsForApi(),
      contact: {
        firstName: document.querySelector("#checkout-first-name").value.trim(),
        lastName: document.querySelector("#checkout-last-name").value.trim(),
        email: document.querySelector("#checkout-email").value.trim(),
        phone: document.querySelector("#checkout-phone").value.trim(),
      },
    });
    checkoutConfirmed = true;
    checkoutOwnerId = profile.id;
    saveCheckoutOrderId(checkoutCartSignature, checkoutOrderId, checkoutOwnerId);
    refreshAccountUI({ profile: result.profile });
    updateCheckoutLoyalty(result.profile, {
      ...quote,
      pointsEarned: result.order.pointsEarned,
    });
    messengerWindow.location.replace(MESSENGER_ORDER_URL);
    status.textContent = t("orderSubmitted");
    try {
      localStorage.removeItem("ycuts-active-order-v1");
    } catch (error) {
      console.error("Could not clear the submitted checkout identifier:", error);
    }
    cart = [];
    updateCart();
    checkoutDialog.close();
    showToast(t("orderSubmitted"));
  } catch (error) {
    messengerWindow.close();
    link.dataset.submitting = "false";
    link.setAttribute("aria-disabled", "false");
    link.classList.remove("is-disabled");
    status.textContent = accountErrorMessage(error);
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  applyLanguage();
  updateCart();
  updateCustomEstimate();
  refreshAccountUI();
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
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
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
document.querySelector("#copy-order-details").addEventListener("click", copyOrderDetails);
const messengerOrderLink = document.querySelector("#send-messenger-order");
messengerOrderLink.href = MESSENGER_ORDER_URL;
messengerOrderLink.addEventListener("click", submitMessengerOrder);
checkoutCustomerForm.addEventListener("input", () => {
  if (!checkoutConfirmed) resetCheckoutProgress();
});
checkoutCustomerForm.addEventListener("submit", (event) => event.preventDefault());
redeemPointsInput.addEventListener("change", async () => {
  if (checkoutConfirmed) return;
  resetCheckoutProgress();
  try {
    const profile = await accountService.refresh();
    refreshAccountUI({ profile });
    if (profile) await updateCheckoutQuoteFromServer();
    else updateCheckoutPricing(null);
  } catch (error) {
    document.querySelector("#order-copy-status").textContent = accountErrorMessage(error);
  }
});
checkoutDialog.addEventListener("close", resetCheckoutProgress);
accountToggle.addEventListener("click", openAccountDialog);
document.querySelector("#account-login-mode").addEventListener("click", () => setAccountMode("login"));
document.querySelector("#account-signup-mode").addEventListener("click", () => setAccountMode("signup"));
accountAuthForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!accountAuthForm.reportValidity()) return;
  const status = document.querySelector("#account-auth-status");
  const submitButton = document.querySelector("#account-submit");
  status.textContent = "";
  submitButton.disabled = true;
  try {
    const profile = accountMode === "signup"
      ? await accountService.register({
        firstName: document.querySelector("#account-first-name").value,
        lastName: document.querySelector("#account-last-name").value,
        email: document.querySelector("#account-email").value,
        phone: document.querySelector("#account-phone").value,
        password: document.querySelector("#account-password").value,
      })
      : await accountService.login({
        email: document.querySelector("#account-email").value,
        password: document.querySelector("#account-password").value,
      });
    refreshAccountUI({ profile, fillCheckout: true });
    setAccountPage("overview");
    document.querySelector("#account-profile-status").textContent = t(
      accountMode === "signup" ? "accountCreated" : "accountSignedIn",
    );
    if (checkoutDialog.open && !checkoutConfirmed) resetCheckoutProgress();
  } catch (error) {
    status.textContent = accountErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});
document.querySelector("#account-profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  try {
    const profile = await accountService.updateProfile({
      firstName: document.querySelector("#profile-first-name").value,
      lastName: document.querySelector("#profile-last-name").value,
      phone: document.querySelector("#profile-phone").value,
    });
    refreshAccountUI({ profile, fillCheckout: true });
    document.querySelector("#account-profile-status").textContent = t("accountSaved");
  } catch (error) {
    document.querySelector("#account-profile-status").textContent = accountErrorMessage(error);
  }
});
document.querySelector("#account-signout").addEventListener("click", async () => {
  try {
    await accountService.signOut();
    refreshAccountUI({ profile: null });
    document.querySelector("#account-auth-status").textContent = t("accountSignedOut");
    if (checkoutDialog.open && !checkoutConfirmed) {
      updateCheckoutPricing(null);
      resetCheckoutProgress();
    }
  } catch (error) {
    document.querySelector("#account-profile-status").textContent = accountErrorMessage(error);
  }
});
document.querySelector("#account-overview-tab").addEventListener("click", () => setAccountPage("overview"));
document.querySelector("#account-history-tab").addEventListener("click", () => setAccountPage("history"));
document.querySelector("#checkout-sign-in").addEventListener("click", openAccountDialog);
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
  if (!event.target.closest("a, button")) return;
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

setAccountMode("login");
setAccountPage("overview");
setTheme(loadThemePreference(), false);
applyLanguage();
updateCustomEstimate();
refreshAccountUI();
updateCart();
if (loadCurrencyPreference() === "EGP") setCurrency("EGP", false);
accountService.refresh()
  .then((profile) => refreshAccountUI({ profile }))
  .catch((error) => {
    document.querySelector("#account-auth-status").textContent = accountErrorMessage(error);
  });
