(function () {
  "use strict";

  /* ============ أدوات مساعدة ============ */
  const $ = (id) => document.getElementById(id);
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const num = (s) => String(s).replace(/\d/g, (d) => AR_DIGITS[d]);
  const pad = (n) => String(n).padStart(2, "0");
  const apiDate = (d) => `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
  const toMin = (t) => { const [h, m] = t.slice(0, 5).split(":").map(Number); return h * 60 + m; };
  const addMin = (t, add) => {
    const total = (toMin(t) + add + 1440) % 1440;
    return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  };
  const fmt12 = (t) => {
    const [h, m] = t.slice(0, 5).split(":").map(Number);
    const h12 = h % 12 || 12;
    return `${num(h12 + ":" + pad(m))} ${h >= 12 ? "م" : "ص"}`;
  };
  const fmtLongDate = (d) =>
    d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const sameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const DAY_START_HOUR = 6;
  const NIGHT_START_HOUR = 18;

  function isDaytime(date = new Date()) {
    return date.getHours() >= DAY_START_HOUR && date.getHours() < NIGHT_START_HOUR;
  }

  function setTheme(isDay) {
    const isNight = !isDay;
    document.body.classList.toggle("dark-mode", isNight);
    $("themeToggle").setAttribute("aria-checked", String(isNight));
    $("themeToggle").setAttribute("aria-label", `الوضع ${isNight ? "الليلي" : "النهاري"}`);
    $("themeToggle").querySelector(".theme-switch-label").textContent = isNight ? "ليلي" : "نهاري";
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isNight ? "#020713" : "#8ec9f5");
  }

  function getNextThemeBoundary(date = new Date()) {
    const next = new Date(date);
    if (date.getHours() < DAY_START_HOUR) {
      next.setHours(DAY_START_HOUR, 0, 0, 0);
    } else if (date.getHours() < NIGHT_START_HOUR) {
      next.setHours(NIGHT_START_HOUR, 0, 0, 0);
    } else {
      next.setDate(next.getDate() + 1);
      next.setHours(DAY_START_HOUR, 0, 0, 0);
    }
    return next;
  }

  function initTheme() {
    const button = $("themeToggle");
    let manualThemeUntil = null;
    setTheme(isDaytime());

    button.addEventListener("click", () => {
      const currentIsDay = !document.body.classList.contains("dark-mode");
      setTheme(!currentIsDay);
      manualThemeUntil = getNextThemeBoundary();
    });

    setInterval(() => {
      const now = new Date();
      if (manualThemeUntil && now < manualThemeUntil) return;
      manualThemeUntil = null;
      setTheme(isDaytime(now));
    }, 60_000);
  }

  const COMMON_ADHKAR = [
    {
      id: "ayat-kursi",
      title: "آية الكرسي",
      repeat: 1,
      text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
      virtue: "آية الكرسي أعظم آية في كتاب الله. أُدرجت هنا للتلاوة، دون تخصيص فضل صباحي أو مسائي غير ثابت في هذا المصدر.",
      source: "سورة البقرة، الآية ٢٥٥؛ صحيح مسلم، رقم ٨١٠."
    },
    {
      id: "niama",
      title: "دعاء شكر النعمة",
      repeat: 1,
      text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
      eveningText: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
      virtue: "من قالها حين يصبح فقد أدّى شكر يومه، ومن قالها حين يمسي فقد أدّى شكر ليلته.",
      source: "سنن أبي داود، رقم ٥٠٧٣."
    },
    {
      id: "fitrah",
      title: "دعاء الفطرة والتوحيد",
      repeat: 1,
      text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَكَلِمَةِ الْإِخْلَاصِ، وَدِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
      eveningText: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَكَلِمَةِ الْإِخْلَاصِ، وَدِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
      virtue: "تجديد للإقرار بالتوحيد واتباع ملة إبراهيم ودين النبي ﷺ.",
      source: "مسند أحمد، رقم ١٥٣٦٧؛ وحسّنه عدد من أهل العلم."
    },
    {
      id: "witness",
      title: "الشهادة لله بالتوحيد",
      repeat: 4,
      text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.",
      eveningText: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.",
      virtue: "ورد أن من قالها أربع مرات أعتقه الله من النار.",
      source: "سنن أبي داود، رقم ٥٠٦٩."
    },
    {
      id: "hasbiyallah",
      title: "حسبي الله ونعم الوكيل",
      repeat: 7,
      text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",
      virtue: "ورد قولها سبع مرات صباحًا ومساءً في أثرٍ اختلف أهل العلم في ثبوته مرفوعًا.",
      source: "سنن أبي داود، رقم ٥٠٨١؛ مع التنبيه إلى الخلاف في صحة رفعه."
    },
    {
      id: "subhanallah-100",
      title: "التسبيح مئة مرة",
      repeat: 100,
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      virtue: "من قالها مئة مرة حين يصبح وحين يمسي لم يأت أحد يوم القيامة بأفضل مما جاء به، إلا من قال مثل قوله أو زاد.",
      source: "صحيح مسلم، رقم ٢٦٩٢."
    },
    {
      id: "tahlil-100",
      title: "كلمة التوحيد",
      repeat: 100,
      text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
      virtue: "من قالها مئة مرة في يومه كان له أجر عظيم، وكانت له حرزًا من الشيطان حتى يمسي.",
      source: "صحيح البخاري، رقم ٣٢٩٣؛ صحيح مسلم، رقم ٢٦٩١."
    },
    {
      id: "tahlil-10",
      title: "كلمة التوحيد عشر مرات",
      repeat: 10,
      text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
      virtue: "ورد فيمن قالها عشر مرات صباحًا أو مساءً فضل عظيم وأجر وحرز من الشيطان.",
      source: "سنن أبي داود، رقم ٥٠٧٧؛ وجامع الترمذي، رقم ٣٤٧٤."
    },
  ];

  async function updateTodayText() {
    const todayEl = $("todayText");
    if (!todayEl) return;
    const today = new Date();
    const gregorian = fmtLongDate(today);
    let hijri = "";
    try {
      const hijriData = await getData(`https://api.aladhan.com/v1/gToH/${apiDate(today)}`);
      const hijriInfo = hijriData && hijriData.hijri ? hijriData.hijri : null;
      if (hijriInfo) {
        const day = hijriInfo.day ?? "";
        const month = hijriInfo.month && hijriInfo.month.ar ? hijriInfo.month.ar : (hijriInfo.month && hijriInfo.month.en ? hijriInfo.month.en : "");
        const year = hijriInfo.year ?? "";
        hijri = `${num(day)} ${month} ${num(year)}`.trim();
      }
    } catch (error) {
      hijri = "";
    }
    const gregorianDate = document.createElement("span");
    gregorianDate.className = "today-date";
    gregorianDate.textContent = gregorian;
    todayEl.replaceChildren(gregorianDate);
    if (hijri) {
      const hijriDate = document.createElement("span");
      hijriDate.className = "today-date";
      hijriDate.textContent = hijri;
      todayEl.append(hijriDate);
    }
  }

  const ADHKAR = {
    morning: [
      {
        id: "opening",
        title: "ذكر الصباح الجامع",
        repeat: 1,
        text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ. رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        virtue: "دعاء جامع بحمد الله وتوحيده، وسؤاله خير اليوم والاستعاذة من شره.",
        source: "صحيح مسلم، رقم ٢٧٢٣."
      },
      {
        id: "bika",
        title: "اللهم بك أصبحنا",
        repeat: 1,
        text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
        virtue: "يجدّد المسلم توكّله على الله وافتقاره إليه في يومه.",
        source: "سنن أبي داود، رقم ٥٠٦٨؛ وجامع الترمذي، رقم ٣٣٩١ (حسن صحيح)."
      },
      {
        id: "muawwidhat",
        title: "سور الإخلاص والفلق والناس",
        repeat: 3,
        repeatNote: "اقرأ الإخلاص والفلق والناس جميعًا في كل مرة، وكرّر المجموعة ثلاث مرات.",
        text: "سورة الإخلاص:\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\n\nسورة الفلق:\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\n\nسورة الناس:\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.",
        virtue: "تُقرأ السور الثلاث كل واحدة ثلاث مرات، وجاء أنها تكفي قارئها من كل شيء.",
        source: "سنن أبي داود، رقم ٥٠٨٢؛ وجامع الترمذي، رقم ٣٥٧٥."
      },
      {
        id: "sayyid-istighfar",
        title: "سيد الاستغفار",
        repeat: 1,
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        virtue: "من قاله موقنًا به في النهار ثم مات قبل أن يمسي دخل الجنة.",
        source: "صحيح البخاري، رقم ٦٣٠٦."
      },
      {
        id: "rida",
        title: "رضيت بالله ربًّا",
        repeat: 3,
        text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
        virtue: "ورد أن من قالها حين يصبح ثلاثًا كان حقًا على الله أن يرضيه يوم القيامة.",
        source: "سنن أبي داود، رقم ٥٠٧٢؛ وجامع الترمذي، رقم ٣٣٨٩."
      },
      {
        id: "bismillah",
        title: "بسم الله الذي لا يضر",
        repeat: 3,
        text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        virtue: "ورد أن من قالها ثلاثًا لم تصبه فجأة بلاء حتى يمسي.",
        source: "سنن أبي داود، رقم ٥٠٨٨؛ وجامع الترمذي، رقم ٣٣٨٨."
      },
      {
        id: "afiyah",
        title: "سؤال العفو والعافية",
        repeat: 1,
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي، وَعَنْ يَمِينِي وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        virtue: "دعاء جامع بالعفو والعافية والحفظ، وكان النبي ﷺ يقوله صباحًا ومساءً.",
        source: "سنن أبي داود، رقم ٥٠٧٤."
      },
      {
        id: "fatr",
        title: "دعاء فاطر السماوات والأرض",
        repeat: 1,
        text: "اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَشَرِّ الشَّيْطَانِ وَشِرْكِهِ.",
        virtue: "تعوّذ بالله من شر النفس والشيطان، وأرشد النبي ﷺ أبا بكر أن يقول هذا الدعاء صباحًا ومساءً.",
        source: "سنن أبي داود، رقم ٥٠٦٧؛ وجامع الترمذي، رقم ٣٣٩٢."
      },
      ...COMMON_ADHKAR,
      {
        id: "morning-rizq",
        title: "سؤال العلم والرزق والعمل الصالح",
        repeat: 1,
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",
        virtue: "دعاء نبوي كان يُقال بعد صلاة الصبح.",
        source: "سنن ابن ماجه، رقم ٩٢٥."
      },
      {
        id: "morning-subhan",
        title: "تسبيح بعدد الخلق",
        repeat: 3,
        text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
        virtue: "أخبر النبي ﷺ أن هذه الكلمات أربع تُقال ثلاث مرات، وهي أحب إليه مما طلع عليه الشمس.",
        source: "صحيح مسلم، رقم ٢٧٢٦."
      }
    ],
    evening: [
      {
        id: "opening",
        title: "ذكر المساء الجامع",
        repeat: 1,
        text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا. رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        virtue: "دعاء جامع بحمد الله وتوحيده، وسؤاله خير الليلة والاستعاذة من شرها.",
        source: "صحيح مسلم، رقم ٢٧٢٣."
      },
      {
        id: "bika",
        title: "اللهم بك أمسينا",
        repeat: 1,
        text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
        virtue: "يجدّد المسلم توكّله على الله وافتقاره إليه في ليلته.",
        source: "سنن أبي داود، رقم ٥٠٦٨؛ وجامع الترمذي، رقم ٣٣٩١ (حسن صحيح)."
      },
      {
        id: "muawwidhat",
        title: "سور الإخلاص والفلق والناس",
        repeat: 3,
        repeatNote: "اقرأ الإخلاص والفلق والناس جميعًا في كل مرة، وكرّر المجموعة ثلاث مرات.",
        text: "سورة الإخلاص:\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\n\nسورة الفلق:\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\n\nسورة الناس:\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.",
        virtue: "تُقرأ السور الثلاث كل واحدة ثلاث مرات، وجاء أنها تكفي قارئها من كل شيء.",
        source: "سنن أبي داود، رقم ٥٠٨٢؛ وجامع الترمذي، رقم ٣٥٧٥."
      },
      {
        id: "sayyid-istighfar",
        title: "سيد الاستغفار",
        repeat: 1,
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        virtue: "من قاله موقنًا به في الليل ثم مات قبل أن يصبح دخل الجنة.",
        source: "صحيح البخاري، رقم ٦٣٠٦."
      },
      {
        id: "rida",
        title: "رضيت بالله ربًّا",
        repeat: 3,
        text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
        virtue: "ورد أن من قالها حين يمسي ثلاثًا كان حقًا على الله أن يرضيه يوم القيامة.",
        source: "سنن أبي داود، رقم ٥٠٧٢؛ وجامع الترمذي، رقم ٣٣٨٩."
      },
      {
        id: "bismillah",
        title: "بسم الله الذي لا يضر",
        repeat: 3,
        text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        virtue: "ورد أن من قالها ثلاثًا لم تصبه فجأة بلاء حتى يصبح.",
        source: "سنن أبي داود، رقم ٥٠٨٨؛ وجامع الترمذي، رقم ٣٣٨٨."
      },
      {
        id: "afiyah",
        title: "سؤال العفو والعافية",
        repeat: 1,
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي، وَعَنْ يَمِينِي وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        virtue: "دعاء جامع بالعفو والعافية والحفظ، وكان النبي ﷺ يقوله صباحًا ومساءً.",
        source: "سنن أبي داود، رقم ٥٠٧٤."
      },
      {
        id: "fatr",
        title: "دعاء فاطر السماوات والأرض",
        repeat: 1,
        text: "اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَشَرِّ الشَّيْطَانِ وَشِرْكِهِ.",
        virtue: "تعوّذ بالله من شر النفس والشيطان، وأرشد النبي ﷺ أبا بكر أن يقول هذا الدعاء صباحًا ومساءً.",
        source: "سنن أبي داود، رقم ٥٠٦٧؛ وجامع الترمذي، رقم ٣٣٩٢."
      },
      {
        id: "kalimatillah",
        title: "الاستعاذة بكلمات الله التامات",
        repeat: 3,
        text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
        virtue: "من قالها ثلاثًا حين يمسي لم تضره حُمَة تلك الليلة.",
        source: "صحيح مسلم، رقم ٢٧٠٩."
      },
      ...COMMON_ADHKAR
    ],
    "after-prayer": [
      {
        id: "after-prayer-istighfar",
        title: "الاستغفار بعد السلام",
        repeat: 3,
        text: "أَسْتَغْفِرُ اللَّهَ.",
        virtue: "كان النبي ﷺ إذا سلّم من الصلاة استغفر ثلاثًا.",
        source: "صحيح مسلم، رقم ٥٩١."
      },
      {
        id: "after-prayer-salam",
        title: "اللهم أنت السلام",
        repeat: 1,
        text: "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.",
        virtue: "يُقال بعد الاستغفار عقب الصلاة.",
        source: "صحيح مسلم، رقم ٥٩١."
      },
      {
        id: "after-prayer-subhan",
        title: "سبحان الله",
        repeat: 33,
        text: "سُبْحَانَ اللَّهِ",
        virtue: "من أذكار دبر الصلاة، ويُستحب أن يسبّح ٣٣ مرة.",
        source: "صحيح مسلم، رقم ٥٩٧."
      },
      {
        id: "after-prayer-alhamd",
        title: "الحمد لله",
        repeat: 33,
        text: "الْحَمْدُ لِلَّهِ",
        virtue: "من أذكار دبر الصلاة، ويُستحب أن يحمد الله ٣٣ مرة.",
        source: "صحيح مسلم، رقم ٥٩٧."
      },
      {
        id: "after-prayer-takbir",
        title: "الله أكبر",
        repeat: 33,
        text: "اللَّهُ أَكْبَرُ",
        virtue: "من أذكار دبر الصلاة، ويُستحب أن يكبِّر ٣٣ مرة.",
        source: "صحيح مسلم، رقم ٥٩٧."
      },
      {
        id: "after-prayer-tahlil",
        title: "لا إله إلا الله",
        repeat: 1,
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        virtue: "من قال هذا الذكر بعد كل صلاة غُفرت خطاياه وإن كانت مثل زبد البحر.",
        source: "صحيح مسلم، رقم ٥٩٧."
      },
      {
        id: "after-prayer-ayat-kursi",
        title: "آية الكرسي",
        repeat: 1,
        text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
        virtue: "ورد في فضل قراءتها دبر كل صلاة مكتوبة.",
        source: "السنن الكبرى للنسائي، رقم ٩٨٤٨؛ وصححه ابن حبان."
      }
    ],
    sleep: [
      {
        id: "sleep-ayat-kursi",
        title: "آية الكرسي",
        repeat: 1,
        text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
        virtue: "من قرأها عند النوم لم يزل عليه من الله حافظ ولا يقربه شيطان حتى يصبح.",
        source: "صحيح البخاري، رقم ٢٣١١."
      },
      {
        id: "sleep-last-verses",
        title: "آخر آيتين من سورة البقرة",
        repeat: 1,
        text: "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ.",
        virtue: "من قرأهما في ليلة كفتاه.",
        source: "صحيح البخاري، رقم ٥٠٠٩؛ صحيح مسلم، رقم ٨٠٨."
      },
      {
        id: "sleep-muawwidhat",
        title: "سور الإخلاص والفلق والناس",
        repeat: 3,
        repeatNote: "اجمع كفيك، واقرأ السور الثلاث، وانفث فيهما وامسح ما استطعت من جسدك؛ كرّر ذلك ثلاثًا.",
        text: "سورة الإخلاص:\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\n\nسورة الفلق:\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\n\nسورة الناس:\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.",
        virtue: "كان النبي ﷺ يقرأ هذه السور عند النوم ويمسح بهن ما استطاع من جسده.",
        source: "صحيح البخاري، رقم ٥٠١٧."
      },
      {
        id: "sleep-subhan",
        title: "سبحان الله",
        repeat: 33,
        text: "سُبْحَانَ اللَّهِ",
        virtue: "علّم النبي ﷺ فاطمة وعليًّا رضي الله عنهما هذا الذكر عند أخذ المضجع.",
        source: "صحيح البخاري، رقم ٣٧٠٥؛ صحيح مسلم، رقم ٢٧٢٧."
      },
      {
        id: "sleep-alhamd",
        title: "الحمد لله",
        repeat: 33,
        text: "الْحَمْدُ لِلَّهِ",
        virtue: "علّم النبي ﷺ فاطمة وعليًّا رضي الله عنهما هذا الذكر عند أخذ المضجع.",
        source: "صحيح البخاري، رقم ٣٧٠٥؛ صحيح مسلم، رقم ٢٧٢٧."
      },
      {
        id: "sleep-takbir",
        title: "الله أكبر",
        repeat: 33,
        text: "اللَّهُ أَكْبَرُ",
        virtue: "علّم النبي ﷺ فاطمة وعليًّا رضي الله عنهما هذا الذكر عند أخذ المضجع.",
        source: "صحيح البخاري، رقم ٣٧٠٥؛ صحيح مسلم، رقم ٢٧٢٧."
      },
      {
        id: "sleep-tahlil",
        title: "لا إله إلا الله",
        repeat: 1,
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        virtue: "من ختم هذا الذكر بعد التسبيح كان خيرًا في الليل، وأعظم في الثواب.",
        source: "صحيح مسلم، رقم ٥٩٧."
      },
      {
        id: "sleep-al-mulk",
        title: "سورة الملك",
        repeat: 1,
        text: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. ...",
        smallText: true,
        virtue: "سورة الملك من السور الجامعة في الحفظ والرحمة، تُقرأ عند النوم في المساء.",
        source: "سورة الملك، آيات ١-٢٩."
      },
      {
        id: "sleep-dua",
        title: "دعاء النوم",
        repeat: 1,
        text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",
        virtue: "كان النبي ﷺ يقوله إذا أراد أن ينام.",
        source: "صحيح البخاري، رقم ٦٣٢٤."
      }
    ]
  };

  /* ============ الاتصال بالـ API (Aladhan) ============ */
  const cache = {};
  async function getData(url) {
    if (cache[url]) return cache[url];
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    if (json.code !== 200) throw new Error("API error");
    cache[url] = json.data;
    return json.data;
  }
  // method=5 : الهيئة المصرية العامة للمساحة
  const getTimings = (date, lat, lng) =>
    getData(
      `https://api.aladhan.com/v1/timings/${apiDate(date)}?latitude=${lat}&longitude=${lng}&method=5&timezonestring=Africa/Cairo`
    );

  /* ============ اختيار المحافظة والمدينة ============ */
  const dailySelection = { g: "", c: "" };
  let hasSavedSelection = false;
  let selectionRevision = 0;
  let qiblaBearing = null;
  let qiblaDeviceHeading = null;
  let qiblaCompassListening = false;
  try {
    const saved = JSON.parse(localStorage.getItem("egPrayerSel") || "null");
    if (saved && EGYPT[saved.g] && EGYPT[saved.g].c[saved.c]) {
      dailySelection.g = String(saved.g);
      dailySelection.c = String(saved.c);
      hasSavedSelection = true;
    }
  } catch (e) { /* تجاهل */ }

  function saveSelection() {
    try { localStorage.setItem("egPrayerSel", JSON.stringify(dailySelection)); } catch (e) { /* تجاهل */ }
  }

  function fillGovs(sel) {
    sel.innerHTML = '<option value="">اختر المحافظة</option>' +
      EGYPT.map((x, i) => `<option value="${i}">${x.g}</option>`).join("");
  }
  function fillCities(sel, gIdx) {
    if (gIdx === "") {
      sel.innerHTML = '<option value="">اختر المدينة</option>';
      sel.disabled = true;
      return;
    }
    sel.innerHTML = '<option value="">اختر المدينة</option>' +
      EGYPT[gIdx].c.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("");
    sel.disabled = false;
  }
  function applySelectionToForms() {
    $("dGov").value = dailySelection.g;
    fillCities($("dCity"), dailySelection.g);
    $("dCity").value = dailySelection.c;
  }
  function currentPlace() {
    if (dailySelection.g === "" || dailySelection.c === "") return null;
    const gov = EGYPT[dailySelection.g];
    const city = gov.c[dailySelection.c];
    return {
      gov: gov.g,
      name: city[0],
      lat: city[1],
      lng: city[2]
    };
  }

  function getQiblaBearing(lat, lng) {
    const radians = (degrees) => degrees * Math.PI / 180;
    const latitude = radians(lat);
    const kaabaLatitude = radians(21.4225);
    const longitudeDifference = radians(39.8262 - lng);
    const y = Math.sin(longitudeDifference) * Math.cos(kaabaLatitude);
    const x = Math.cos(latitude) * Math.sin(kaabaLatitude) -
      Math.sin(latitude) * Math.cos(kaabaLatitude) * Math.cos(longitudeDifference);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function renderQibla() {
    const place = currentPlace();
    $("qiblaCompassButton").disabled = !place;
    if (!place) {
      qiblaBearing = null;
      $("qiblaPlace").textContent = "اختر مدينتك من قسم مواقيت الصلاة لمعرفة اتجاه القبلة.";
      $("qiblaBearing").textContent = "—";
      $("qiblaCompass").setAttribute("aria-label", "اتجاه القبلة غير متاح قبل اختيار المدينة");
      $("qiblaArrow").style.transform = "rotate(0deg)";
      $("qiblaHint").textContent = "اختر مدينة لعرض زاوية القبلة.";
      $("qiblaStatus").textContent = "";
      return;
    }

    qiblaBearing = getQiblaBearing(place.lat, place.lng);
    const roundedBearing = Math.round(qiblaBearing) % 360;
    $("qiblaPlace").textContent = `اتجاه القبلة من ${place.name}، ${place.gov}`;
    $("qiblaBearing").textContent = `${num(roundedBearing)}° من الشمال`;
    $("qiblaCompass").setAttribute("aria-label", `اتجاه القبلة ${num(roundedBearing)} درجة من الشمال`);
    $("qiblaArrow").style.transform = `rotate(${qiblaBearing - (qiblaDeviceHeading || 0)}deg)`;
    $("qiblaHint").textContent = qiblaDeviceHeading === null
      ? "الزاوية محسوبة من إحداثيات المدينة. قد تختلف البوصلة الحية حسب المجال المغناطيسي ومعايرة الهاتف."
      : "حرّك هاتفك حتى يشير السهم إلى القبلة؛ قد تتأثر الدقة بالمجال المغناطيسي.";
  }

  function updateDeviceHeading(event) {
    const heading = typeof event.webkitCompassHeading === "number"
      ? event.webkitCompassHeading
      : event.absolute && typeof event.alpha === "number" ? (360 - event.alpha) % 360 : null;
    if (heading === null || qiblaBearing === null) return;
    qiblaDeviceHeading = (heading + 360) % 360;
    $("qiblaArrow").style.transform = `rotate(${qiblaBearing - qiblaDeviceHeading}deg)`;
    $("qiblaHint").textContent = "حرّك هاتفك حتى يشير السهم إلى القبلة؛ قد تتأثر الدقة بالمجال المغناطيسي.";
    $("qiblaStatus").textContent = "البوصلة الحية تعمل. قد تحتاج إلى معايرة الهاتف.";
  }

  async function enableQiblaCompass() {
    const orientationEvent = window.DeviceOrientationEvent;
    if (!orientationEvent) {
      $("qiblaStatus").textContent = "البوصلة الحية غير مدعومة في هذا المتصفح؛ استخدم زاوية القبلة من الشمال.";
      return;
    }
    if (qiblaCompassListening) {
      $("qiblaStatus").textContent = "البوصلة الحية تعمل بالفعل.";
      return;
    }

    try {
      if (typeof orientationEvent.requestPermission === "function") {
        const permission = await orientationEvent.requestPermission();
        if (permission !== "granted") {
          $("qiblaStatus").textContent = "لم يتم السماح باستخدام البوصلة. يمكنك معرفة الاتجاه من الزاوية المعروضة.";
          return;
        }
      }
      window.addEventListener("deviceorientation", updateDeviceHeading);
      window.addEventListener("deviceorientationabsolute", updateDeviceHeading);
      qiblaCompassListening = true;
      $("qiblaCompassButton").textContent = "البوصلة الحية تعمل";
      $("qiblaStatus").textContent = "في انتظار قراءة البوصلة...";
      window.setTimeout(() => {
        if (qiblaDeviceHeading === null) {
          $("qiblaStatus").textContent = "لم تصل قراءة من حساس البوصلة؛ استخدم زاوية القبلة من الشمال.";
        }
      }, 5000);
    } catch (error) {
      $("qiblaStatus").textContent = "تعذر تشغيل البوصلة الحية؛ استخدم زاوية القبلة من الشمال.";
    }
  }

  function onGovChange(e) {
    selectionRevision++;
    dailySelection.g = e.target.value;
    dailySelection.c = "";
    saveSelection();
    applySelectionToForms();
    renderAll();
  }
  function onCityChange(e) {
    selectionRevision++;
    dailySelection.c = e.target.value;
    saveSelection();
    applySelectionToForms();
    renderAll();
  }

  function setLocationStatus(message) {
    const status = $("locationStatus");
    status.textContent = message;
    status.hidden = !message;
  }

  function nearestPlace(lat, lng) {
    const radians = (degrees) => degrees * Math.PI / 180;
    let nearest = null;
    let shortest = Infinity;

    EGYPT.forEach((gov, g) => {
      gov.c.forEach((city, c) => {
        const latDistance = radians(city[1] - lat);
        const lngDistance = radians(city[2] - lng);
        const a = Math.sin(latDistance / 2) ** 2 +
          Math.cos(radians(lat)) * Math.cos(radians(city[1])) * Math.sin(lngDistance / 2) ** 2;
        const distance = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        if (distance < shortest) {
          shortest = distance;
          nearest = { g, c, distance };
        }
      });
    });

    return nearest;
  }

  function locateUser() {
    if (!navigator.geolocation) {
      setLocationStatus("تحديد الموقع غير متاح في هذا المتصفح. اختر المحافظة والمدينة يدويًا.");
      return;
    }

    const revision = selectionRevision;
    const button = $("locateBtn");
    button.disabled = true;
    setLocationStatus("جاري تحديد موقعك...");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        button.disabled = false;
        if (revision !== selectionRevision) {
          setLocationStatus("تم الاحتفاظ بالمحافظة والمدينة اللتين اخترتهما يدويًا.");
          return;
        }

        const { latitude, longitude } = coords;
        if (latitude < 21.5 || latitude > 32.5 || longitude < 24.5 || longitude > 37.5) {
          setLocationStatus("الموقع خارج مصر. اختر المحافظة والمدينة يدويًا.");
          return;
        }

        const nearest = nearestPlace(latitude, longitude);
        if (!nearest || nearest.distance > 100) {
          setLocationStatus("تعذر تحديد أقرب مدينة لموقعك. اختر المحافظة والمدينة يدويًا.");
          return;
        }

        dailySelection.g = String(nearest.g);
        dailySelection.c = String(nearest.c);
        saveSelection();
        applySelectionToForms();
        renderAll();

        const place = currentPlace();
        setLocationStatus(`تم تحديد موقعك بالقرب من ${place.name}، محافظة ${place.gov}.`);
      },
      (error) => {
        button.disabled = false;
        if (revision !== selectionRevision) {
          setLocationStatus("تم الاحتفاظ بالمحافظة والمدينة اللتين اخترتهما يدويًا.");
          return;
        }
        const message = error.code === error.PERMISSION_DENIED
          ? "لم يتم السماح بالوصول إلى الموقع. اختر المحافظة والمدينة يدويًا أو اسمح بالموقع."
          : error.code === error.TIMEOUT
            ? "استغرق تحديد الموقع وقتًا طويلًا. اختر المحافظة والمدينة يدويًا أو حاول مرة أخرى."
            : "تعذر تحديد موقعك. اختر المحافظة والمدينة يدويًا أو حاول مرة أخرى.";
        setLocationStatus(message);
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 }
    );
  }

  function autoLocateWhenAvailable() {
    if (!navigator.geolocation) return;
    if (!hasSavedSelection) {
      locateUser();
      return;
    }
    if (!navigator.permissions || !navigator.permissions.query) return;

    const revision = selectionRevision;
    navigator.permissions.query({ name: "geolocation" }).then((permission) => {
      if (permission.state === "granted" && revision === selectionRevision) locateUser();
    }).catch(() => {
      setLocationStatus("يمكنك تحديد موقعك تلقائيًا من الزر، أو اختيار المحافظة والمدينة يدويًا.");
    });
  }

  /* ============ الأقسام ============ */
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on);
      });
      document.querySelectorAll(".panel").forEach((panel) => {
        panel.hidden = panel.id !== `tab-${tab}`;
      });
    });
  });

  document.querySelectorAll(".daily-section-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.dataset.dailySection;
      document.querySelectorAll(".daily-section-tab").forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      $("dailyFard").hidden = section !== "fard";
      $("dailySunnah").hidden = section !== "sunnah";
      if (section === "sunnah") renderSunnah();
    });
  });

  /* ============ أذكار الصباح والمساء ============ */
  let adhkarPeriod = "";
  let adhkarPrayer = "Fajr";
  let adhkarDate = "";
  const adhkarProgress = {
    morning: {},
    evening: {},
    "after-prayer:Fajr": {},
    "after-prayer:Dhuhr": {},
    "after-prayer:Asr": {},
    "after-prayer:Maghrib": {},
    "after-prayer:Isha": {},
    sleep: {}
  };

  function getAdhkarProgressKey(period = adhkarPeriod) {
    return period === "after-prayer" ? `${period}:${adhkarPrayer}` : period;
  }

  function getAdhkarDate() {
    const today = new Date();
    return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  }

  function setAdhkarStatus(message) {
    const status = $("adhkarStatus");
    status.textContent = message;
    status.hidden = !message;
  }

  function readAdhkarProgress(period, storageKey = period) {
    try {
      const saved = JSON.parse(localStorage.getItem(`egAdhkar:${adhkarDate}:${storageKey}`) || "{}");
      const progress = {};
      ADHKAR[period].forEach((item) => {
        const count = saved[item.id];
        if (Number.isInteger(count) && count >= 0) {
          progress[item.id] = Math.min(count, item.repeat);
        }
      });
      return progress;
    } catch (error) {
      setAdhkarStatus("تعذرت قراءة التقدّم المحفوظ على هذا الجهاز.");
      return {};
    }
  }

  function saveAdhkarProgress() {
    try {
      localStorage.setItem(
        `egAdhkar:${adhkarDate}:${getAdhkarProgressKey()}`,
        JSON.stringify(adhkarProgress[getAdhkarProgressKey()])
      );
      setAdhkarStatus("");
    } catch (error) {
      setAdhkarStatus("تعذر حفظ التقدّم على هذا الجهاز؛ سيظل ظاهرًا حتى إغلاق الصفحة.");
    }
  }

  function refreshAdhkarDate() {
    const today = getAdhkarDate();
    if (today === adhkarDate) return;
    adhkarDate = today;
    Object.keys(adhkarProgress).forEach((key) => {
      const period = key.split(":")[0];
      adhkarProgress[key] = readAdhkarProgress(period, key);
    });
  }

  function renderAdhkar() {
    refreshAdhkarDate();
    $("adhkarContent").hidden = !adhkarPeriod;
    $("adhkarPrompt").hidden = Boolean(adhkarPeriod);
    $("afterPrayerChoices").hidden = adhkarPeriod !== "after-prayer";
    if (!adhkarPeriod) {
      document.querySelectorAll(".adhkar-period").forEach((button) => {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
      });
      return;
    }

    const entries = ADHKAR[adhkarPeriod];
    const progressKey = getAdhkarProgressKey();
    const progress = adhkarProgress[progressKey];
    const list = $("adhkarList");
    list.replaceChildren();

    document.querySelectorAll(".after-prayer-choice").forEach((button) => {
      const selected = button.dataset.prayer === adhkarPrayer;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll(".adhkar-period").forEach((button) => {
      const selected = button.dataset.period === adhkarPeriod;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    let completed = 0;
    entries.forEach((item) => {
      const count = progress[item.id] || 0;
      if (count >= item.repeat) completed++;

      const card = document.createElement("article");
      card.className = "adhkar-card";

      const title = document.createElement("h3");
      title.className = "adhkar-title";
      title.textContent = item.title;

      const text = document.createElement("p");
      text.className = "adhkar-text";
      if (item.smallText) text.classList.add("adhkar-text-small");
      text.textContent = adhkarPeriod === "evening" && item.eveningText ? item.eveningText : item.text;

      if (item.repeatNote) {
        const repeatNote = document.createElement("p");
        repeatNote.className = "adhkar-repeat-note";
        repeatNote.textContent = item.repeatNote;
        card.append(title, text, repeatNote);
      } else {
        card.append(title, text);
      }

      const virtue = document.createElement("p");
      virtue.className = "adhkar-virtue";
      const virtueLabel = document.createElement("strong");
      virtueLabel.textContent = "الفضل: ";
      virtue.append(virtueLabel, document.createTextNode(item.virtue));

      const source = document.createElement("p");
      source.className = "adhkar-source";
      const sourceLabel = document.createElement("strong");
      sourceLabel.textContent = "الحديث: ";
      source.append(sourceLabel, document.createTextNode(item.source));

      const controls = document.createElement("div");
      controls.className = "adhkar-controls";
      const countLabel = document.createElement("span");
      countLabel.className = "adhkar-count";
      countLabel.textContent = `التكرار: ${num(count)} / ${num(item.repeat)}`;

      const countButton = document.createElement("button");
      countButton.className = "adhkar-count-button";
      countButton.type = "button";
      countButton.textContent = count >= item.repeat ? "اكتمل الذكر" : "سجّلت مرة";
      countButton.disabled = count >= item.repeat;
      countButton.setAttribute("aria-label", `تسجيل تكرار الذكر: ${num(count + 1)} من ${num(item.repeat)}`);
      countButton.addEventListener("click", () => {
        refreshAdhkarDate();
        const currentProgress = adhkarProgress[getAdhkarProgressKey()];
        if ((currentProgress[item.id] || 0) >= item.repeat) return;
        currentProgress[item.id] = (currentProgress[item.id] || 0) + 1;
        saveAdhkarProgress();
        renderAdhkar();
      });
      controls.append(countLabel, countButton);

      card.append(virtue, source, controls);
      list.append(card);
    });

    $("adhkarProgress").textContent =
      `أتممت ${num(completed)} من ${num(entries.length)} أذكار هذه المجموعة`;
  }

  document.querySelectorAll(".adhkar-period").forEach((button) => {
    button.addEventListener("click", () => {
      refreshAdhkarDate();
      adhkarPeriod = button.dataset.period;
      const progressKey = getAdhkarProgressKey();
      adhkarProgress[progressKey] = readAdhkarProgress(adhkarPeriod, progressKey);
      renderAdhkar();
    });
  });

  document.querySelectorAll(".after-prayer-choice").forEach((button) => {
    button.addEventListener("click", () => {
      refreshAdhkarDate();
      adhkarPrayer = button.dataset.prayer;
      const progressKey = getAdhkarProgressKey("after-prayer");
      adhkarProgress[progressKey] = readAdhkarProgress("after-prayer", progressKey);
      renderAdhkar();
    });
  });  
  
  $("adhkarReset").addEventListener("click", () => {
    refreshAdhkarDate();
    adhkarProgress[getAdhkarProgressKey()] = {};
    saveAdhkarProgress();
    renderAdhkar();
  });

  /* ============ مواعيد الصلاة اليومية ============ */
  const PRAYERS = [
    { key: "Fajr", name: "الفجر" },
    { key: "Sunrise", name: "الشروق", minor: true },
    { key: "Dhuhr", name: "الظهر" },
    { key: "Asr", name: "العصر" },
    { key: "Maghrib", name: "المغرب" },
    { key: "Isha", name: "العشاء" }
  ];
  const RAWATIB = [
    { key: "Fajr", name: "الفجر", sunnahs: [{ position: "قبلية", rakahs: "ركعتان", confirmed: true, timing: "قبل الفرض" }] },
    {
      key: "Dhuhr",
      name: "الظهر",
      sunnahs: [
        { position: "قبلية", rakahs: "أربع ركعات", confirmed: true, timing: "قبل الفرض" },
        { position: "بعدية", rakahs: "ركعتان", confirmed: true, timing: "بعد الفرض" }
      ],
      note: "وردت أيضًا أربع ركعات بعد الظهر."
    },
    { key: "Asr", name: "العصر", sunnahs: [{ position: "قبلية", rakahs: "أربع ركعات", confirmed: false, timing: "قبل الفرض" }] },
    { key: "Maghrib", name: "المغرب", sunnahs: [{ position: "بعدية", rakahs: "ركعتان", confirmed: true, timing: "بعد الفرض" }] },
    { key: "Isha", name: "العشاء", sunnahs: [{ position: "بعدية", rakahs: "ركعتان", confirmed: true, timing: "بعد الفرض" }] }
  ];
  let daily = null;       // { times, tomorrowFajr }
  let dailyToken = 0;
  let hijriYear = null;

  function show(prefix, state) {
    // state: hint | loading | error | result
    $(prefix + "Hint").hidden = state !== "hint";
    $(prefix + "Loading").hidden = state !== "loading";
    $(prefix + "Error").hidden = state !== "error";
    $(prefix + "Result").hidden = state !== "result";
  }

  async function renderDaily() {
    const place = currentPlace();
    const token = ++dailyToken;
    daily = null;
    if (!place) { show("d", "hint"); return; }
    show("d", "loading");
    try {
      const today = new Date();
      const tomorrow = new Date(today.getTime() + 86400000);
      const [t, tm] = await Promise.all([
        getTimings(today, place.lat, place.lng),
        getTimings(tomorrow, place.lat, place.lng)
      ]);
      if (token !== dailyToken) return;
      hijriYear = parseInt(t.date.hijri.year, 10);
      daily = { times: t.timings, tomorrowFajr: tm.timings.Fajr };

      $("dList").innerHTML = PRAYERS.map((p) =>
        `<li data-key="${p.key}" class="${p.minor ? "minor" : ""}">
           <span class="name">${p.name}</span>
           <span class="time">${fmt12(t.timings[p.key])}</span>
         </li>`
      ).join("");
      renderRawatib(t.timings);
      $("dPlace").textContent = `المواعيد بتوقيت ${place.name} - ${place.gov} (الهيئة المصرية العامة للمساحة)`;
      show("d", "result");
      updateNext();
    } catch (err) {
      if (token !== dailyToken) return;
      show("d", "error");
    }
  }

  function renderRawatib(timings) {
    const cards = RAWATIB.map((prayer) => {
      const card = document.createElement("article");
      card.className = "rawatib-card";

      const heading = document.createElement("h3");
      heading.textContent = `سنة صلاة ${prayer.name}`;
      card.append(heading);

      const prayerTime = document.createElement("p");
      prayerTime.className = "rawatib-prayer-time";
      prayerTime.textContent = `وقت الفرض: ${fmt12(timings[prayer.key])}`;
      card.append(prayerTime);

      const list = document.createElement("ul");
      prayer.sunnahs.forEach((sunnah) => {
        const item = document.createElement("li");
        const status = sunnah.confirmed ? "سنة راتبة مؤكدة" : "سنة غير مؤكدة";
        item.textContent = `${sunnah.position} — ${sunnah.rakahs} (${status})، ${sunnah.timing}؛ ${sunnah.position === "قبلية" ? "بعد دخول وقت الفرض" : "بعد أداء الفرض"}.`;
        list.append(item);
      });
      card.append(list);

      if (prayer.note) {
        const note = document.createElement("p");
        note.className = "rawatib-note";
        note.textContent = prayer.note;
        card.append(note);
      }
      return card;
    });

    $("dRawatib").replaceChildren(...cards);
  }

  function updateNext() {
    if (!daily) return;
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const five = PRAYERS.filter((p) => !p.minor);
    let next = null, remain = 0, timeStr = "";

    for (const p of five) {
      const sec = toMin(daily.times[p.key]) * 60;
      if (sec > nowSec) { next = p; remain = sec - nowSec; timeStr = daily.times[p.key]; break; }
    }
    if (!next) {
      next = five[0];
      timeStr = daily.tomorrowFajr;
      remain = 86400 - nowSec + toMin(daily.tomorrowFajr) * 60;
    }

    document.querySelectorAll("#dList li").forEach((li) =>
      li.classList.toggle("next", li.dataset.key === next.key)
    );
    $("nextName").textContent = next.name;
    $("nextTime").textContent = fmt12(timeStr);
    const h = Math.floor(remain / 3600), m = Math.floor((remain % 3600) / 60), s = remain % 60;
    $("nextCount").textContent = num(`${pad(h)}:${pad(m)}:${pad(s)}`);
  }
  setInterval(updateNext, 1000);

  // لو الصفحة فضلت مفتوحة وعدّى منتصف الليل، نحدّث التاريخ والمواعيد تلقائياً
  let lastDay = new Date().getDate();
  setInterval(() => {
    const d = new Date().getDate();
    if (d !== lastDay) {
      lastDay = d;
      updateTodayText();
      renderAll();
      renderAdhkar();
    }
  }, 30000);

  /* ============ مواعيد السنن ============ */
  let sunnahToken = 0;
  function parseApiDate(str) {
    const [d, m, y] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  async function hijriToGreg(day, month, year) {
    const data = await getData(`https://api.aladhan.com/v1/hToG/${pad(day)}-${pad(month)}-${year}`);
    return parseApiDate(data.gregorian.date);
  }
  async function getHijriYear(place) {
    if (hijriYear) return hijriYear;
    const t = await getTimings(new Date(), place.lat, place.lng);
    hijriYear = parseInt(t.date.hijri.year, 10);
    return hijriYear;
  }

  function makeSunnahCard(title, rakahs, time, note) {
    const card = document.createElement("article");
    card.className = "sunnah-card";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const rakahsText = document.createElement("p");
    const rakahsLabel = document.createElement("strong");
    rakahsLabel.textContent = "عدد الركعات: ";
    rakahsText.append(rakahsLabel, document.createTextNode(rakahs));
    const timeText = document.createElement("p");
    const timeLabel = document.createElement("strong");
    timeLabel.textContent = "الوقت: ";
    timeText.append(timeLabel, document.createTextNode(time));
    const noteText = document.createElement("p");
    noteText.className = "sunnah-note";
    noteText.textContent = note;
    card.append(heading, rakahsText, timeText, noteText);
    return card;
  }

  async function getNextEidDate(isFitr, today, year) {
    const day = isFitr ? 1 : 10;
    const month = isFitr ? 10 : 12;
    let date = await hijriToGreg(day, month, year);
    if (date < startOfDay(today)) date = await hijriToGreg(day, month, year + 1);
    return date;
  }

  async function renderSunnah() {
    const place = currentPlace();
    const token = ++sunnahToken;
    $("dSunnahCards").hidden = true;
    $("dSunnahHint").hidden = Boolean(place);
    $("dSunnahError").hidden = true;
    $("dSunnahLoading").hidden = !place;
    if (!place) return;

    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);

    try {
      const [todayData, tomorrowData, hijriYearValue] = await Promise.all([
        getTimings(today, place.lat, place.lng),
        getTimings(tomorrow, place.lat, place.lng),
        getHijriYear(place)
      ]);
      if (token !== sunnahToken) return;

      hijriYear = hijriYearValue;
      const [fitrDate, adhaDate] = await Promise.all([
        getNextEidDate(true, today, hijriYearValue),
        getNextEidDate(false, today, hijriYearValue)
      ]);
      const [fitrData, adhaData] = await Promise.all([
        getTimings(fitrDate, place.lat, place.lng),
        getTimings(adhaDate, place.lat, place.lng)
      ]);
      if (token !== sunnahToken) return;

      const times = todayData.timings;
      const cards = [
        makeSunnahCard(
          "صلاة الوتر",
          "ركعة واحدة على الأقل، وتُصلّى وترًا",
          `من بعد العشاء (${fmt12(times.Isha)}) حتى الفجر (${fmt12(tomorrowData.timings.Fajr)})`,
          "يجوز أداؤها بعد العشاء، والأفضل جعلها آخر صلاة الليل."
        ),
        makeSunnahCard(
          "صلاة الضحى",
          "ركعتان فأكثر، وتُصلّى مثنى مثنى",
          `تقريبًا من ${fmt12(addMin(times.Sunrise, 15))} إلى ${fmt12(addMin(times.Dhuhr, -10))}`,
          "يبدأ وقتها بعد الشروق بنحو ١٥ دقيقة، وينتهي قبل أذان الظهر."
        ),
        makeSunnahCard(
          "قيام الليل",
          "ركعتان ركعتان، ثم الوتر؛ ولا يلزم عدد محدد",
          `وقتها من بعد العشاء (${fmt12(times.Isha)}) إلى الفجر (${fmt12(tomorrowData.timings.Fajr)})`,
          `بداية الثلث الأخير تقريبًا: ${fmt12(times.Lastthird)}.`
        ),
        makeSunnahCard(
          "صلاة عيد الفطر",
          "ركعتان",
          `${fmt12(addMin(fitrData.timings.Sunrise, 20))} تقريبًا — ${fmtLongDate(fitrDate)}`,
          "تُصلّى بعد الشروق بنحو ١٥ إلى ٢٠ دقيقة. التاريخ والموعد تقريبيان حتى إعلان الجهات الرسمية."
        ),
        makeSunnahCard(
          "صلاة عيد الأضحى",
          "ركعتان",
          `${fmt12(addMin(adhaData.timings.Sunrise, 20))} تقريبًا — ${fmtLongDate(adhaDate)}`,
          "تُصلّى بعد الشروق بنحو ١٥ إلى ٢٠ دقيقة. التاريخ والموعد تقريبيان حتى إعلان الجهات الرسمية."
        )
      ];

      $("dSunnahCards").replaceChildren(...cards);
      $("dSunnahHint").hidden = true;
      $("dSunnahLoading").hidden = true;
      $("dSunnahCards").hidden = false;
    } catch (err) {
      if (token !== sunnahToken) return;
      $("dSunnahLoading").hidden = true;
      $("dSunnahError").replaceChildren(
        document.createTextNode("تعذر تحميل مواعيد السنن. تأكد من الاتصال بالإنترنت. "),
        Object.assign(document.createElement("button"), {
          className: "retry",
          type: "button",
          textContent: "إعادة المحاولة"
        })
      );
      $("dSunnahError").querySelector("button").addEventListener("click", renderSunnah);
      $("dSunnahError").hidden = false;
    }
  }

  /* ============ تشغيل ============ */
  function renderAll() {
    renderDaily();
    renderSunnah();
    renderQibla();
  }

  function init() {
    initTheme();
    updateTodayText();
    $("year").textContent = num(new Date().getFullYear());

    fillGovs($("dGov"));
    applySelectionToForms();

    $("dGov").addEventListener("change", onGovChange);
    $("dCity").addEventListener("change", onCityChange);
    $("dRetry").addEventListener("click", renderDaily);
    $("locateBtn").addEventListener("click", locateUser);
    $("qiblaCompassButton").addEventListener("click", enableQiblaCompass);

    renderAdhkar();
    renderAll();
    autoLocateWhenAvailable();
  }

  init();
})();