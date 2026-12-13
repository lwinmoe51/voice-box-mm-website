const translations = {
  my: {
    skip: "အကြောင်းအရာသို့ ကျော်ရန်",
    brandAria: "Voice Box MM ပင်မစာမျက်နှာ",
    menuOpen: "လမ်းညွှန် မီနူးဖွင့်ရန်",
    menuClose: "လမ်းညွှန် မီနူးပိတ်ရန်",
    navAria: "အဓိက လမ်းညွှန်မီနူး",
    navHow: "အသုံးပြုနည်း",
    navFeatures: "ပါဝင်ချက်များ",
    navAbout: "အကြောင်းအရာနှင့် ကျေးဇူးတင်လွှာ",
    navContact: "ဆက်သွယ်ရန်",
    languageAria: "ဘာသာစကားရွေးရန်",
    themeToggle: "အလင်းအပြင်အဆင်သို့ ပြောင်းရန်",
    themeToggleTitle: "အပြင်အဆင်ပြောင်းရန်",
    downloadNav: "ဒေါင်းလုဒ်",
    metaDescription: "Voice Box MM — မြန်မာနှင့် အင်္ဂလိပ်စာသားများကို စက်တွင်းမှာပဲ အသံဖန်တီးပေးသော Windows app.",
    heroBadge: "အင်တာနက်မလို 100% စက်တွင်းအသံဖန်တီးမှု · Windows 10/11 Portable · ခြေရာခံမှုမရှိ",
    heroTitle: "မြန်မာနဲ့ အင်္ဂလိပ် စာသားတွေကို အသံအဖြစ် ဖန်တီးလိုက်ပါ။",
    heroDescription: "Voice Box MM က မြန်မာနှင့် အင်္ဂလိပ်စာသားများကို သဘာဝကျသော အသံအဖြစ် ပြောင်းပေးသည့် မြန်ဆန်၊ လုံခြုံပြီး အင်တာနက်မလိုသော Windows desktop app ဖြစ်ပါတယ်။ Tauri v2၊ Rust နဲ့ ONNX Runtime ကို အသုံးပြုထားပါတယ်။",
    downloadNow: "Windows အတွက် အခမဲ့ ဒေါင်းလုဒ်",
    viewGithub: "GitHub တွင် ကြည့်ရန်",
    downloadMeta: "Windows 64-bit Portable ZIP · v2026.12.12",
    trustPrivate: "ကိုယ်ရေးအချက်အလက်ကို စက်ထဲမှာပဲ ထားပါတယ်",
    trustOffline: "တပ်ဆင်ပြီးနောက် အင်တာနက်မလိုပါ",
    previewAria: "Voice Box MM အက်ပ်၏ မြင်ကွင်းနမူနာ",
    mockKicker: "အသံစတူဒီယို · စက်တွင်း",
    mockReady: "အသင့်ဖြစ်ပါပြီ",
    mockTitle: "သင့်စကားတွေကို အသံထွက်စေပါ။",
    mockText: "မင်္ဂလာပါ။ Voice Box MM မှ ကြိုဆိုပါတယ်။",
    mockStatChars: "စာလုံး ၃၈ လုံး",
    mockStatWords: "စကားလုံး ၈ လုံး",
    mockVoiceLabel: "အသံ",
    mockSpeedLabel: "အသံအမြန်နှုန်း",
    mockFormatLabel: "ဖိုင်အမျိုးအစား",
    mockGenerate: "အသံဖန်တီးရန်",
    noteBurmese: "မြန်မာ + အင်္ဂလိပ်",
    noteLanguages: "ဘာသာစကား နှစ်မျိုး",
    notePrivate: "သင့်စက်ထဲမှာပဲ",
    noteNoCloud: "Cloud သို့ ပို့ခြင်းမရှိ",
    factsAria: "အက်ပ်၏ အဓိကအချက်အလက်များ",
    factVoices: "သဘာဝကျသော အသံများ",
    factSpeed: "အသံအမြန်နှုန်း ချိန်ညှိမှု",
    factFormats: "တစ်ချက်နှိပ် ဖိုင်ထုတ်ယူမှု",
    factSample: "Mono WAV အရည်အသွေး",
    howEyebrow: "စတင်အသုံးပြုရန်",
    howTitle: "သုံးဆင့်နဲ့ အသံဖန်တီးပါ",
    howIntro: "Installer မလို၊ စနစ်တကျ folder တစ်ခုထဲကနေ တိုက်ရိုက်အသုံးပြုနိုင်ပါတယ်။",
    stepOneTitle: "ဒေါင်းလုဒ်ဆွဲပါ",
    stepOneBody: "အပေါ်ကခလုတ်ကိုနှိပ်ပြီး Windows 64-bit Portable ZIP ကို ရယူပါ။",
    stepTwoTitle: "ZIP ဖိုင်ကို ဖြည်ပါ",
    stepTwoBody: "ZIP ထဲက ဖိုင်အားလုံးကို ပုံမှန် folder တစ်ခုထဲသို့ ဖြည်ထားပါ။",
    stepThreeTitle: "ဖွင့်ပြီး အသံဖန်တီးပါ",
    stepThreeBody: "VoiceBoxMM.exe ကိုဖွင့်ပြီး စာသား၊ အသံနှင့် ဖိုင်အမျိုးအစားကို ရွေးပါ။",
    notesEyebrow: "မစခင် သိထားရန်",
    notesTitle: "အရေးကြီးသော အသုံးပြုမှုမှတ်ချက်များ",
    folderNoteTitle: "ဖိုင်တွဲဖွဲ့စည်းပုံကို ထိန်းထားပါ",
    folderNoteBody: "VoiceBoxMM.exe ကို resources/ ဖိုင်တွဲနှင့် onnxruntime.dll တို့မှ ခွဲမရွှေ့ပါနှင့်။ အားလုံးကို ဖြည်ထားသည့် ဖိုင်တွဲအတွင်းတွင် အတူထားပါ။",
    smartscreenTitle: "Windows SmartScreen သတိပေးချက်",
    smartscreenBody: "ပထမဆုံးဖွင့်ချိန်တွင် SmartScreen ပေါ်လာနိုင်ပါတယ်။ ထိုအခါ “More info” ကိုနှိပ်ပြီး “Run anyway” ကိုရွေးပါ။",
    noiseTitle: "Htet Myat အသံနှင့်ပတ်သက်၍",
    noiseBody: "Htet Myat အသံတွင် စာသားအချို့အတွက် နောက်ခံအသံအနည်းငယ် ကြားရနိုင်ပါတယ်။ မူရင်း Python နှင့် Rust မော်ဒယ်နှစ်မျိုးစလုံးတွင် တွေ့ရပြီး မော်ဒယ်/အသံထုတ်စနစ်ကို နောက်ပိုင်းစစ်ဆေးရန် မှတ်တမ်းတင်ထားပါတယ်။ Shoon၊ Thazin နှင့် Ko Banyar တို့တွင် အသံပိုမိုသန့်ရှင်းပါတယ်။",
    issueLink: "သိရှိထားသော ပြဿနာအသေးစိတ်",
    requirementsTitle: "စနစ်လိုအပ်ချက်",
    requirementsBody: "Windows 10 (1809+) သို့မဟုတ် Windows 11 (64-bit)၊ အနည်းဆုံး RAM 4 GB (8 GB အကြံပြု) နှင့် AVX2 ပါသော CPU လိုအပ်ပါတယ်။ Dedicated GPU မလိုပါ။ Microsoft Edge WebView2 Runtime လည်း လိုအပ်ပြီး Windows 11 တွင် ပုံမှန်အားဖြင့် ပါဝင်ပါတယ်။",
    featuresEyebrow: "VOICE BOX MM ၏ အားသာချက်များ",
    featuresTitle: "ဖန်တီးမှုအတွက် လိုအပ်သမျှ",
    featuresIntro: "နေ့စဉ် narration၊ သင်ခန်းစာနှင့် content ဖန်တီးမှုအတွက် ရိုးရှင်းတဲ့ အသံထုတ်လုပ်မှု။",
    featureLocalTitle: "စက်တွင်းမှာပဲ လုံခြုံစွာ",
    featureLocalBody: "အသံဖန်တီးမှုအားလုံးကို သင့်ကွန်ပျူတာပေါ်တွင်သာ လုပ်ဆောင်ပါတယ်။ Script နဲ့ အသံဖိုင်တွေကို အင်တာနက်ပေါ် မပို့ပါ။",
    featureVoicesTitle: "သဘာဝကျသော အသံ ၄ မျိုး",
    featureVoicesBody: "Shoon၊ Thazin၊ Ko Banyar နှင့် Htet Myat တို့ထဲမှ သင့်အကြောင်းအရာနှင့် လိုက်ဖက်သော အသံကို ရွေးချယ်ပါ။",
    featureSpeedTitle: "အသံအမြန်နှုန်း ချိန်ညှိနိုင်",
    featureSpeedBody: "0.75× မှ 1.50× အထိ ချိန်ညှိပြီး narration၊ reel သို့မဟုတ် သင်ခန်းစာအတွက် သင့်တော်သော ပြောဆိုနှုန်းကို ရယူပါ။",
    featureExportTitle: "WAV နှင့် MP3 ထုတ်ယူမှု",
    featureExportBody: "24 kHz mono WAV သို့မဟုတ် 128 kbps MP3 အဖြစ် သိမ်းပြီး သင်ရွေးထားသော folder ထဲသို့ တိုက်ရိုက်ထုတ်ယူပါ။",
    featureThemesTitle: "အပြင်အဆင် နှစ်မျိုး",
    featureThemesBody: "Emerald Obsidian အမှောင်အပြင်အဆင်နှင့် မျက်စိသက်သာသော Warm Paper အလင်းအပြင်အဆင်ကို ပြောင်းသုံးပါ။",
    featureEngineTitle: "Native Rust + Tauri v2",
    featureEngineBody: "Rust နှင့် ONNX Runtime ကိုအသုံးပြုထားသော Windows desktop app ဖြစ်ပြီး အသံဖန်တီးမှုကို နောက်ခံလုပ်ငန်းစဉ်တွင် လုပ်ဆောင်ပေးပါတယ်။",
    aboutEyebrow: "Open-source · စက်တွင်းဦးစားပေး",
    aboutTitle: "မြန်မာအသံနည်းပညာအတွက် ကျေးဇူးတင်လွှာ",
    aboutBody: "Voice Box MM ကို Nara Mini v1 မော်ဒယ်အပေါ် အခြေခံတည်ဆောက်ထားပါတယ်။ မြန်မာနှင့် အင်္ဂလိပ် အသံမော်ဒယ်များကို ဖန်တီး၊ မျှဝေပေးခဲ့သော YeeNyunn နှင့် Nara Audio အဖွဲ့အား လေးစားစွာ ကျေးဇူးတင်ပါတယ်။",
    licenseBody: "Nara Mini v1 နှင့် ပါဝင်သော open-source အစိတ်အပိုင်းများသည် သက်ဆိုင်ရာ Apache License 2.0 စည်းကမ်းများအောက်တွင် ဖြန့်ချိထားပါတယ်။",
    modelLink: "Nara Mini v1 မော်ဒယ်စာမျက်နှာ",
    creditsEyebrow: "ကျေးဇူးတင်လွှာ",
    creditsTitle: "ဤအလုပ်ကို ဖြစ်မြောက်စေသူများ",
    creditNara: "Nara Mini v1 မော်ဒယ်ဖန်တီးသူများ",
    creditEspeak: "အင်္ဂလိပ်စာသား အသံထွက်ပြောင်းလဲမှု",
    creditOnnx: "စက်တွင်း neural inference",
    creditTauri: "ပွင့်လင်းရင်းမြစ် desktop app နည်းပညာ",
    contactEyebrow: "ဖန်တီးသူထံ ဆက်သွယ်ရန်",
    contactTitle: "မေးစရာရှိပါသလား။",
    contactIntro: "အကြံပြုချက်၊ bug report သို့မဟုတ် ပူးပေါင်းဆောင်ရွက်မှုအတွက် ဆက်သွယ်နိုင်ပါတယ်။",
    developerLabel: "ဖန်တီးသူ",
    developerRole: "ဆော့ဖ်ဝဲ အင်ဂျင်နီယာ · Voice Box MM",
    linkedinLabel: "LinkedIn",
    telegramLabel: "Telegram",
    emailLabel: "အီးမေးလ်ပို့ရန်",
    githubLabel: "GitHub repository",
    copyEmail: "အီးမေးလ်လိပ်စာ ကူးယူရန်",
    footerCopyright: "© 2026 Lwin Moe · Voice Box MM · Apache 2.0 License",
    backTop: "အပေါ်သို့ ပြန်သွားရန်",
    downloadToast: "VoiceBoxMM-v2026.12.12-win64.zip ကို စတင်ဒေါင်းလုဒ်ဆွဲနေပါပြီ...",
    copySuccess: "အီးမေးလ်လိပ်စာကို ကူးယူပြီးပါပြီ။",
    copyFailure: "ကူးယူ၍မရပါ။ dev.lwinmoe@gmail.com ကို ကိုယ်တိုင်ကူးယူပါ။",
    themeToLight: "အလင်းအပြင်အဆင်သို့ ပြောင်းရန်",
    themeToDark: "အမှောင်အပြင်အဆင်သို့ ပြောင်းရန်",
  },
  en: {
    skip: "Skip to content",
    brandAria: "Voice Box MM home",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    navAria: "Main navigation",
    navHow: "How to Use",
    navFeatures: "Features",
    navAbout: "About & Credits",
    navContact: "Contact",
    languageAria: "Choose language",
    themeToggle: "Switch to light theme",
    themeToggleTitle: "Change appearance",
    downloadNav: "Download",
    metaDescription: "Voice Box MM — fast, private offline Burmese and English text-to-speech for Windows.",
    heroBadge: "100% offline · Windows 10/11 · Zero telemetry",
    heroTitle: "Give your Burmese and English words a voice.",
    heroDescription: "Voice Box MM is a fast, private Windows desktop studio that turns Burmese and English text into natural speech. It runs locally with Tauri v2, Rust, and ONNX Runtime.",
    downloadNow: "Download free for Windows",
    viewGithub: "View on GitHub",
    downloadMeta: "Windows 64-bit Portable ZIP · v2026.12.12",
    trustPrivate: "Your work stays on your device",
    trustOffline: "No internet needed after installation",
    previewAria: "Voice Box MM application preview",
    mockKicker: "VOICE STUDIO · LOCAL",
    mockReady: "Ready for a session",
    mockTitle: "Give your words a voice.",
    mockText: "Hello! Welcome to Voice Box MM.",
    mockStatChars: "38 characters",
    mockStatWords: "8 words",
    mockVoiceLabel: "Voice",
    mockSpeedLabel: "Speaking speed",
    mockFormatLabel: "Format",
    mockGenerate: "Generate voice",
    noteBurmese: "Burmese + English",
    noteLanguages: "Two languages",
    notePrivate: "On your device",
    noteNoCloud: "Nothing sent to the cloud",
    factsAria: "Application highlights",
    factVoices: "Natural voice options",
    factSpeed: "Adjustable speaking speed",
    factFormats: "One-click audio export",
    factSample: "Mono WAV output",
    howEyebrow: "GETTING STARTED",
    howTitle: "Start creating in three steps",
    howIntro: "No installer needed. Launch it directly from the extracted portable folder.",
    stepOneTitle: "Download the ZIP",
    stepOneBody: "Use the button above to get the Windows 64-bit portable ZIP release.",
    stepTwoTitle: "Extract the archive",
    stepTwoBody: "Extract every file from the ZIP into a regular folder on your PC.",
    stepThreeTitle: "Launch and create",
    stepThreeBody: "Open VoiceBoxMM.exe, enter text, choose a voice and export format.",
    notesEyebrow: "BEFORE YOU START",
    notesTitle: "Important usage notes",
    folderNoteTitle: "Keep the portable folder together",
    folderNoteBody: "Keep VoiceBoxMM.exe beside the resources/ folder and onnxruntime.dll. Do not move the executable on its own.",
    smartscreenTitle: "Windows SmartScreen notice",
    smartscreenBody: "SmartScreen may appear the first time you launch the app. Select “More info,” then “Run anyway.”",
    noiseTitle: "Htet Myat voice observation",
    noiseBody: "The Htet Myat voice can have slight background noise on some phrases. It has also been observed in the upstream Python and Rust model runs and is documented for a future model/vocoder investigation. Shoon, Thazin, and Ko Banyar are the cleanest options.",
    issueLink: "Read the known issue",
    requirementsTitle: "System requirements",
    requirementsBody: "Windows 10 (1809+) or Windows 11 (64-bit), at least 4 GB RAM (8 GB recommended), and an AVX2-capable CPU are required. No dedicated GPU is needed. Microsoft Edge WebView2 Runtime is also required and is normally included with Windows 11.",
    featuresEyebrow: "WHY VOICE BOX MM",
    featuresTitle: "Made for your creative workflow",
    featuresIntro: "Straightforward voice generation for narration, lessons, tutorials, and everyday content.",
    featureLocalTitle: "Private and on-device",
    featureLocalBody: "Speech is generated on your computer. Your scripts and audio are not sent to an online service.",
    featureVoicesTitle: "Four natural voices",
    featureVoicesBody: "Choose the voice that suits your content: Shoon, Thazin, Ko Banyar, or Htet Myat.",
    featureSpeedTitle: "Adjust the speaking pace",
    featureSpeedBody: "Set the speed from 0.75× to 1.50× to fit narration, reels, lessons, or tutorials.",
    featureExportTitle: "Export WAV or MP3",
    featureExportBody: "Save 24 kHz mono WAV or 128 kbps MP3 directly to a folder you choose.",
    featureThemesTitle: "Two comfortable themes",
    featureThemesBody: "Switch between Emerald Obsidian dark mode and the easy-on-the-eyes Warm Paper light mode.",
    featureEngineTitle: "Native Rust + Tauri v2",
    featureEngineBody: "A Windows desktop app built with Rust and ONNX Runtime, with synthesis running in the background.",
    aboutEyebrow: "OPEN SOURCE · LOCAL FIRST",
    aboutTitle: "Built with the Burmese TTS community",
    aboutBody: "Voice Box MM is based on Nara Mini v1. We are grateful to YeeNyunn and the Nara Audio team for creating and sharing Burmese and English speech models with the community.",
    licenseBody: "Nara Mini v1 and included open-source components are distributed under their respective Apache License 2.0 terms.",
    modelLink: "Explore the Nara Mini v1 model",
    creditsEyebrow: "WITH THANKS",
    creditsTitle: "Projects behind the experience",
    creditNara: "Creators of the Nara Mini v1 model",
    creditEspeak: "English text phonemization",
    creditOnnx: "On-device neural inference",
    creditTauri: "Open-source desktop technology",
    contactEyebrow: "GET IN TOUCH",
    contactTitle: "Have a question?",
    contactIntro: "Reach out with feedback, a bug report, or an idea to collaborate.",
    developerLabel: "CREATOR",
    developerRole: "Software Engineer · Voice Box MM",
    linkedinLabel: "LinkedIn",
    telegramLabel: "Telegram",
    emailLabel: "Email",
    githubLabel: "GitHub repository",
    copyEmail: "Copy email address",
    footerCopyright: "© 2026 Lwin Moe · Voice Box MM · Apache 2.0 License",
    backTop: "Back to top",
    downloadToast: "Downloading VoiceBoxMM-v2026.12.12-win64.zip...",
    copySuccess: "Email address copied.",
    copyFailure: "Could not copy. Please copy dev.lwinmoe@gmail.com manually.",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },
};

const root = document.documentElement;
const toast = document.querySelector("#toast");
const menu = document.querySelector("#site-nav");
const menuButton = document.querySelector("#menu-toggle");
let toastTimer;
let activeToastKey = null;

function getStored(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function saveStored(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional in private browsing. */ }
}

function applyLanguage(language) {
  const selected = language === "en" ? "en" : "my";
  const dictionary = translations[selected];
  root.lang = selected;
  root.dataset.language = selected;
  document.title = selected === "my"
    ? "Voice Box MM — မြန်မာနှင့် အင်္ဂလိပ် အသံဖန်တီးမှု"
    : "Voice Box MM — Offline Burmese & English Text to Speech";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value !== undefined) element.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const value = dictionary[element.dataset.i18nTitle];
    if (value !== undefined) element.title = value;
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    const value = dictionary[element.dataset.i18nContent];
    if (value !== undefined) element.setAttribute("content", value);
  });
  document.querySelectorAll(".language-option").forEach((button) => {
    const active = button.dataset.language === selected;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateThemeLabel();
  menuButton.setAttribute("aria-label", dictionary[menu.classList.contains("is-open") ? "menuClose" : "menuOpen"]);
  if (activeToastKey) toast.textContent = dictionary[activeToastKey];
  saveStored("voicebox_lang", selected);
}

function currentTheme() {
  return root.dataset.theme === "light" ? "light" : "dark";
}

function updateThemeLabel() {
  const button = document.querySelector("#theme-toggle");
  const language = root.lang === "en" ? "en" : "my";
  const nextLabel = currentTheme() === "dark"
    ? translations[language].themeToLight
    : translations[language].themeToDark;
  button.setAttribute("aria-label", nextLabel);
  button.title = translations[language].themeToggleTitle;
}

function applyTheme(theme, persist = true) {
  const selected = theme === "light" ? "light" : "dark";
  root.dataset.theme = selected;
  document.querySelector('meta[name="theme-color"]').content = selected === "dark" ? "#0A0B0D" : "#F5F2EB";
  if (persist) saveStored("voicebox_theme", selected);
  updateThemeLabel();
}

function showToast(messageKey) {
  activeToastKey = messageKey;
  toast.textContent = translations[root.lang][messageKey];
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    activeToastKey = null;
  }, 4200);
}

function closeMenu() {
  menu.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", translations[root.lang].menuOpen);
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", translations[root.lang][isOpen ? "menuClose" : "menuOpen"]);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

document.querySelectorAll("[data-download]").forEach((link) => {
  link.addEventListener("click", () => showToast("downloadToast"));
});

document.querySelector("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("dev.lwinmoe@gmail.com");
    showToast("copySuccess");
  } catch {
    showToast("copyFailure");
  }
});

const sections = ["how-to-use", "features", "about", "contact"].map((id) => document.getElementById(id));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      document.querySelectorAll(".site-nav a").forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-25% 0px -62% 0px", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

const themePreference = getStored("voicebox_theme");
const initialTheme = themePreference === "light" || themePreference === "dark"
  ? themePreference
  : (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark");
applyTheme(initialTheme, Boolean(themePreference));
const systemTheme = window.matchMedia?.("(prefers-color-scheme: light)");
systemTheme?.addEventListener("change", (event) => {
  if (!getStored("voicebox_theme")) applyTheme(event.matches ? "light" : "dark", false);
});
const savedLanguage = getStored("voicebox_lang");
applyLanguage(savedLanguage === "en" ? "en" : "my");
