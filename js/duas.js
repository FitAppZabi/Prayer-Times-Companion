/*
 * duas.js — Offline duas library.
 * Only widely-known, authentic duas from the Quran and well-known
 * collections (Hisn al-Muslim / the major hadith books), with their
 * standard references. Arabic text is always shown in Arabic;
 * translations are plain renderings in English, Urdu and Hindi.
 *
 * Fields: id, cat, ar (Arabic), tr (transliteration), ref (source),
 *         repeat (optional times), en / ur / hi (meanings).
 */
(function (global) {
  'use strict';

  var CATEGORIES = ['morning', 'sleep', 'travel', 'eating', 'parents', 'forgiveness'];

  var DUAS = [
    /* ---------------- Morning & Evening ---------------- */
    {
      id: 'rabbana-atina', cat: 'morning', ref: 'Quran 2:201',
      ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      tr: 'Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina ‘adhaban-nar.',
      en: 'Our Lord, give us good in this world and good in the Hereafter, and shield us from the punishment of the Fire.',
      ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما، اور ہمیں آگ کے عذاب سے بچا۔',
      hi: 'हे हमारे रब! हमें दुनिया में भी भलाई दे और आख़िरत में भी भलाई दे, और हमें आग के अज़ाब से बचा।'
    },
    {
      id: 'ilman-nafia', cat: 'morning', ref: 'Ibn Majah 925',
      ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
      tr: 'Allahumma inni as’aluka ‘ilman nafi‘a, wa rizqan tayyiba, wa ‘amalan mutaqabbala.',
      en: 'O Allah, I ask You for beneficial knowledge, pure provision, and deeds that are accepted. (Said in the morning.)',
      ur: 'اے اللہ! میں تجھ سے نفع بخش علم، پاکیزہ رزق اور قبول ہونے والے عمل کا سوال کرتا ہوں۔ (صبح کی دعا)',
      hi: 'हे अल्लाह! मैं तुझसे लाभदायक ज्ञान, पवित्र रोज़ी और स्वीकार किए जाने वाले कर्म की दुआ करता हूँ। (सुबह की दुआ)'
    },
    {
      id: 'asbahna', cat: 'morning', ref: 'Sahih Muslim 2723',
      ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      tr: 'Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa ‘ala kulli shay’in qadir. Rabbi as’aluka khayra ma fi hadhal-yawmi wa khayra ma ba‘dah, wa a‘udhu bika min sharri ma fi hadhal-yawmi wa sharri ma ba‘dah. Rabbi a‘udhu bika minal-kasali wa su’il-kibar. Rabbi a‘udhu bika min ‘adhabin fin-nari wa ‘adhabin fil-qabr.',
      en: 'We have entered the morning and the whole kingdom belongs to Allah. All praise is for Allah. There is no god but Allah alone, without partner; His is the dominion and His is the praise, and He has power over all things. My Lord, I ask You for the good of this day and the good after it, and I seek refuge in You from the evil of this day and the evil after it. My Lord, I seek refuge in You from laziness and the evils of old age, and from punishment in the Fire and punishment in the grave. (In the evening, begin with “Amsayna wa amsal-mulku lillah…”)',
      ur: 'ہم نے صبح کی اور ساری بادشاہت اللہ کی ہو گئی، اور تمام تعریفیں اللہ کے لیے ہیں۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہت ہے اور اسی کے لیے تعریف ہے، اور وہ ہر چیز پر قادر ہے۔ اے میرے رب! میں تجھ سے اس دن کی بھلائی اور اس کے بعد کی بھلائی مانگتا ہوں، اور اس دن کے شر اور اس کے بعد کے شر سے تیری پناہ چاہتا ہوں۔ اے میرے رب! میں سستی اور بڑھاپے کی برائی سے تیری پناہ چاہتا ہوں، اور آگ کے عذاب اور قبر کے عذاب سے تیری پناہ چاہتا ہوں۔ (شام کو "أمسينا وأمسى الملك لله" سے آغاز کریں)',
      hi: 'हमने सुबह की और सारा राज्य अल्लाह का हो गया, और सारी प्रशंसा अल्लाह के लिए है। अल्लाह के सिवा कोई पूज्य नहीं, वह अकेला है, उसका कोई साझी नहीं, उसी का राज्य है और उसी के लिए प्रशंसा है, और वह हर चीज़ पर सामर्थ्य रखता है। हे मेरे रब! मैं तुझसे इस दिन की भलाई और इसके बाद की भलाई माँगता हूँ, और इस दिन की बुराई और इसके बाद की बुराई से तेरी शरण चाहता हूँ। हे मेरे रब! मैं आलस्य और बुढ़ापे की बुराई से, आग के अज़ाब और क़ब्र के अज़ाब से तेरी शरण चाहता हूँ। (शाम को "अम्सैना व अम्सल-मुल्कु लिल्लाह" से आरंभ करें)'
    },
    {
      id: 'bismillahilladhi', cat: 'morning', ref: 'Abu Dawud 5088', repeat: 3,
      ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      tr: 'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i, wa huwas-sami‘ul-‘alim.',
      en: 'In the name of Allah, with whose name nothing on earth or in the heaven can cause harm — and He is the All-Hearing, the All-Knowing. (Morning and evening.)',
      ur: 'اللہ کے نام کے ساتھ، جس کے نام کے ساتھ زمین و آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ سب کچھ سننے والا، سب کچھ جاننے والا ہے۔ (صبح و شام)',
      hi: 'अल्लाह के नाम के साथ, जिसके नाम के साथ धरती और आकाश में कोई चीज़ हानि नहीं पहुँचा सकती, और वह सब सुनने वाला, सब जानने वाला है। (सुबह और शाम)'
    },
    {
      id: 'raditu', cat: 'morning', ref: 'Abu Dawud 5072', repeat: 3,
      ar: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
      tr: 'Raditu billahi rabba, wa bil-islami dina, wa bi-Muhammadin sallallahu ‘alayhi wa sallama nabiyya.',
      en: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet. (Morning and evening.)',
      ur: 'میں اللہ کے رب ہونے، اسلام کے دین ہونے اور محمد ﷺ کے نبی ہونے پر راضی ہوں۔ (صبح و شام)',
      hi: 'मैं अल्लाह के रब होने, इस्लाम के दीन होने और मुहम्मद ﷺ के नबी होने पर राज़ी हूँ। (सुबह और शाम)'
    },
    {
      id: 'hasbiyallah', cat: 'morning', ref: 'Abu Dawud 5081', repeat: 7,
      ar: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
      tr: 'Hasbiyallahu la ilaha illa huwa, ‘alayhi tawakkaltu, wa huwa rabbul-‘arshil-‘azim.',
      en: 'Allah is sufficient for me; there is no god but He. In Him I put my trust, and He is the Lord of the Mighty Throne. (Morning and evening.)',
      ur: 'میرے لیے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں، اسی پر میں نے بھروسا کیا، اور وہ عرشِ عظیم کا رب ہے۔ (صبح و شام)',
      hi: 'मेरे लिए अल्लाह ही काफ़ी है, उसके सिवा कोई पूज्य नहीं, उसी पर मैंने भरोसा किया, और वह महान अर्श का रब है। (सुबह और शाम)'
    },

    /* ---------------- Sleeping & Waking ---------------- */
    {
      id: 'bismika-allahumma', cat: 'sleep', ref: 'Sahih al-Bukhari 6324',
      ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      tr: 'Bismika Allahumma amutu wa ahya.',
      en: 'In Your name, O Allah, I die and I live. (Before sleeping.)',
      ur: 'اے اللہ! تیرے نام کے ساتھ میں مرتا ہوں اور جیتا ہوں۔ (سوتے وقت)',
      hi: 'हे अल्लाह! तेरे नाम के साथ मैं मरता हूँ और जीता हूँ। (सोते समय)'
    },
    {
      id: 'ahyana', cat: 'sleep', ref: 'Sahih al-Bukhari 6312',
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
      tr: 'Alhamdu lillahilladhi ahyana ba‘da ma amatana, wa ilayhin-nushur.',
      en: 'All praise is for Allah, who gave us life after He caused us to die, and to Him is the resurrection. (On waking up.)',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت کے بعد زندگی بخشی، اور اسی کی طرف اٹھ کر جانا ہے۔ (جاگتے وقت)',
      hi: 'सारी प्रशंसा अल्लाह के लिए है जिसने हमें मृत्यु के बाद जीवन दिया, और उसी की ओर उठकर जाना है। (जागते समय)'
    },
    {
      id: 'qini-adhabak', cat: 'sleep', ref: 'At-Tirmidhi 3398', repeat: 3,
      ar: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
      tr: 'Allahumma qini ‘adhabaka yawma tab‘athu ‘ibadak.',
      en: 'O Allah, shield me from Your punishment on the Day You resurrect Your servants. (Before sleeping.)',
      ur: 'اے اللہ! مجھے اپنے عذاب سے بچا، اس دن جب تو اپنے بندوں کو اٹھائے گا۔ (سوتے وقت)',
      hi: 'हे अल्लाह! मुझे अपने अज़ाब से बचा, उस दिन जब तू अपने बंदों को उठाएगा। (सोते समय)'
    },

    /* ---------------- Travel ---------------- */
    {
      id: 'sakhkhara', cat: 'travel', ref: 'Quran 43:13–14',
      ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
      tr: 'Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun.',
      en: 'Glory to Him who has subjected this (vehicle) to us, and we could never have controlled it by ourselves — and surely, to our Lord we will return. (When setting out on a journey.)',
      ur: 'پاک ہے وہ ذات جس نے اس (سواری) کو ہمارے تابع کر دیا، حالانکہ ہم اسے قابو میں لانے والے نہ تھے، اور بے شک ہم اپنے رب کی طرف لوٹنے والے ہیں۔ (سفر شروع کرتے وقت)',
      hi: 'पवित्र है वह जिसने इस (सवारी) को हमारे अधीन कर दिया, हालाँकि हम इसे वश में करने वाले न थे, और निश्चय ही हम अपने रब की ओर लौटने वाले हैं। (यात्रा आरंभ करते समय)'
    },
    {
      id: 'hawwin-safar', cat: 'travel', ref: 'Sahih Muslim 1342',
      ar: 'اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
      tr: 'Allahumma hawwin ‘alayna safarana hadha watwi ‘anna bu‘dah. Allahumma antas-sahibu fis-safari wal-khalifatu fil-ahl. Allahumma inni a‘udhu bika min wa‘tha’is-safari, wa ka’abatil-manzari, wa su’il-munqalabi fil-mali wal-ahl.',
      en: 'O Allah, make this journey of ours easy for us and shorten its distance. O Allah, You are the Companion on the journey and the Guardian of our families. O Allah, I seek refuge in You from the hardship of travel, from a distressing sight, and from an evil return to wealth and family.',
      ur: 'اے اللہ! ہمارا یہ سفر ہم پر آسان کر دے اور اس کی دوری ہم پر سمیٹ دے۔ اے اللہ! تو ہی سفر میں ساتھی ہے اور اہل و عیال میں نگہبان ہے۔ اے اللہ! میں سفر کی مشقت، برے منظر اور مال و اہل کی طرف بری واپسی سے تیری پناہ چاہتا ہوں۔',
      hi: 'हे अल्लाह! हमारी यह यात्रा हमारे लिए आसान कर दे और इसकी दूरी हमारे लिए समेट दे। हे अल्लाह! तू ही यात्रा में साथी है और परिवार में संरक्षक है। हे अल्लाह! मैं यात्रा की कठिनाई, बुरे दृश्य और धन व परिवार की ओर बुरी वापसी से तेरी शरण चाहता हूँ।'
    },

    /* ---------------- Eating ---------------- */
    {
      id: 'before-eating', cat: 'eating', ref: 'Hisn al-Muslim',
      ar: 'بِسْمِ اللَّهِ',
      tr: 'Bismillah.',
      en: 'In the name of Allah. (Before eating. If you forget, say when you remember: “Bismillahi fi awwalihi wa akhirih” — in the name of Allah at its beginning and its end.)',
      ur: 'اللہ کے نام کے ساتھ۔ (کھانے سے پہلے۔ اگر بھول جائیں تو یاد آنے پر کہیں: "بسم الله في أوله وآخره")',
      hi: 'अल्लाह के नाम के साथ। (खाने से पहले। यदि भूल जाएँ तो याद आने पर कहें: "बिस्मिल्लाहि फ़ी अव्वलिही व आख़िरिह")'
    },
    {
      id: 'after-eating', cat: 'eating', ref: 'Abu Dawud 4023',
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
      tr: 'Alhamdu lillahilladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.',
      en: 'All praise is for Allah, who fed me this and provided it for me, without any power or strength from me. (After eating.)',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں جس نے مجھے یہ کھانا کھلایا اور میری کسی طاقت و قوت کے بغیر مجھے یہ رزق دیا۔ (کھانے کے بعد)',
      hi: 'सारी प्रशंसा अल्लाह के लिए है जिसने मुझे यह खिलाया और मेरी किसी शक्ति के बिना मुझे यह रोज़ी दी। (खाने के बाद)'
    },
    {
      id: 'for-host', cat: 'eating', ref: 'Sahih Muslim 2042',
      ar: 'اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
      tr: 'Allahumma barik lahum fima razaqtahum, waghfir lahum warhamhum.',
      en: 'O Allah, bless them in what You have provided them, forgive them, and have mercy on them. (For the one who served you food.)',
      ur: 'اے اللہ! انہیں اس رزق میں برکت دے جو تو نے انہیں عطا کیا، انہیں بخش دے اور ان پر رحم فرما۔ (کھانا کھلانے والے کے لیے)',
      hi: 'हे अल्लाह! उन्हें उस रोज़ी में बरकत दे जो तूने उन्हें दी, उन्हें क्षमा कर और उन पर दया कर। (खाना खिलाने वाले के लिए)'
    },

    /* ---------------- For Parents ---------------- */
    {
      id: 'irhamhuma', cat: 'parents', ref: 'Quran 17:24',
      ar: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
      tr: 'Rabbi irhamhuma kama rabbayani saghira.',
      en: 'My Lord, have mercy on them (my parents), just as they raised me when I was small.',
      ur: 'اے میرے رب! ان دونوں پر رحم فرما جس طرح انہوں نے بچپن میں میری پرورش کی۔',
      hi: 'हे मेरे रब! उन दोनों पर दया कर जिस प्रकार उन्होंने बचपन में मेरा पालन-पोषण किया।'
    },
    {
      id: 'ighfir-li-waliwalidayya', cat: 'parents', ref: 'Quran 14:41',
      ar: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
      tr: 'Rabbana ighfir li wa liwalidayya wa lil-mu’minina yawma yaqumul-hisab.',
      en: 'Our Lord, forgive me, my parents, and the believers on the Day the reckoning is established.',
      ur: 'اے ہمارے رب! مجھے، میرے والدین کو اور سب مومنوں کو اس دن بخش دے جس دن حساب قائم ہوگا۔',
      hi: 'हे हमारे रब! मुझे, मेरे माता-पिता को और सभी ईमान वालों को उस दिन क्षमा कर जिस दिन हिसाब स्थापित होगा।'
    },
    {
      id: 'awzini', cat: 'parents', ref: 'Quran 46:15',
      ar: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي',
      tr: 'Rabbi awzi‘ni an ashkura ni‘matakallati an‘amta ‘alayya wa ‘ala walidayya, wa an a‘mala salihan tardah, wa aslih li fi dhurriyyati.',
      en: 'My Lord, inspire me to be grateful for Your favour which You bestowed on me and on my parents, and to do righteous deeds that please You — and make my offspring righteous for me.',
      ur: 'اے میرے رب! مجھے توفیق دے کہ میں تیری اس نعمت کا شکر ادا کروں جو تو نے مجھ پر اور میرے والدین پر کی، اور ایسے نیک عمل کروں جن سے تو راضی ہو، اور میری اولاد کو بھی میرے لیے نیک بنا۔',
      hi: 'हे मेरे रब! मुझे प्रेरित कर कि मैं तेरी उस कृपा का आभार मानूँ जो तूने मुझ पर और मेरे माता-पिता पर की, और ऐसे सत्कर्म करूँ जिनसे तू प्रसन्न हो, और मेरी संतान को भी मेरे लिए नेक बना।'
    },

    /* ---------------- Forgiveness ---------------- */
    {
      id: 'afuwwun', cat: 'forgiveness', ref: 'At-Tirmidhi 3513',
      ar: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
      tr: 'Allahumma innaka ‘afuwwun tuhibbul-‘afwa fa‘fu ‘anni.',
      en: 'O Allah, You are Pardoning and You love to pardon — so pardon me. (Especially in the last ten nights of Ramadan.)',
      ur: 'اے اللہ! تو معاف کرنے والا ہے اور معافی کو پسند کرتا ہے، پس مجھے معاف فرما۔ (خصوصاً رمضان کی آخری دس راتوں میں)',
      hi: 'हे अल्लाह! तू क्षमा करने वाला है और क्षमा को पसंद करता है, अतः मुझे क्षमा कर। (विशेषकर रमज़ान की अंतिम दस रातों में)'
    },
    {
      id: 'sayyid-istighfar', cat: 'forgiveness', ref: 'Sahih al-Bukhari 6306',
      ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      tr: 'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana ‘abduk, wa ana ‘ala ‘ahdika wa wa‘dika mastata‘t. A‘udhu bika min sharri ma sana‘t. Abu’u laka bini‘matika ‘alayya, wa abu’u bidhanbi, faghfir li, fa’innahu la yaghfirudh-dhunuba illa anta.',
      en: 'O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I keep my covenant and promise to You as much as I am able. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me, and I confess my sin — so forgive me, for no one forgives sins except You. (The master supplication for forgiveness.)',
      ur: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی استطاعت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ چاہتا ہوں۔ میں تیری نعمت کا اقرار کرتا ہوں جو مجھ پر ہے، اور اپنے گناہ کا اعتراف کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہوں کو بخشنے والا نہیں۔ (سید الاستغفار)',
      hi: 'हे अल्लाह! तू मेरा रब है, तेरे सिवा कोई पूज्य नहीं। तूने मुझे पैदा किया और मैं तेरा बंदा हूँ, और मैं अपनी सामर्थ्य भर तेरे वचन और प्रतिज्ञा पर क़ायम हूँ। मैं अपने किए की बुराई से तेरी शरण चाहता हूँ। मैं मुझ पर तेरी कृपा को स्वीकार करता हूँ, और अपने पाप को स्वीकार करता हूँ — अतः मुझे क्षमा कर, क्योंकि तेरे सिवा कोई पापों को क्षमा करने वाला नहीं। (सय्यिदुल इस्तिग़फ़ार)'
    },
    {
      id: 'zalamna-anfusana', cat: 'forgiveness', ref: 'Quran 7:23',
      ar: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
      tr: 'Rabbana zalamna anfusana, wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.',
      en: 'Our Lord, we have wronged ourselves — and if You do not forgive us and have mercy on us, we will surely be among the losers. (The dua of Adam and Hawwa, peace be upon them.)',
      ur: 'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو ہمیں نہ بخشے اور ہم پر رحم نہ کرے تو ہم خسارہ پانے والوں میں سے ہو جائیں گے۔ (حضرت آدم و حوا علیہما السلام کی دعا)',
      hi: 'हे हमारे रब! हमने अपने आप पर अत्याचार किया, और यदि तू हमें क्षमा न करे और हम पर दया न करे तो हम घाटा पाने वालों में से हो जाएँगे। (हज़रत आदम व हव्वा अलैहिमस्सलाम की दुआ)'
    },
    {
      id: 'la-ilaha-illa-anta', cat: 'forgiveness', ref: 'Quran 21:87',
      ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      tr: 'La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.',
      en: 'There is no god but You; glory be to You. Indeed, I have been among the wrongdoers. (The dua of Yunus, peace be upon him — for distress and repentance.)',
      ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی ظالموں میں سے تھا۔ (حضرت یونس علیہ السلام کی دعا — پریشانی اور توبہ کے لیے)',
      hi: 'तेरे सिवा कोई पूज्य नहीं, तू पवित्र है, निश्चय ही मैं ही अत्याचारियों में से था। (हज़रत यूनुस अलैहिस्सलाम की दुआ — परेशानी और तौबा के लिए)'
    },
    {
      id: 'astaghfirullah-azim', cat: 'forgiveness', ref: 'Abu Dawud 1517',
      ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
      tr: 'Astaghfirullahal-‘azim alladhi la ilaha illa huwal-hayyul-qayyum, wa atubu ilayh.',
      en: 'I seek the forgiveness of Allah the Mighty — besides whom there is no god — the Ever-Living, the Sustainer of all; and I turn to Him in repentance.',
      ur: 'میں اللہ عظیم سے بخشش مانگتا ہوں، جس کے سوا کوئی معبود نہیں، جو ہمیشہ زندہ اور سب کو قائم رکھنے والا ہے، اور میں اسی کی طرف توبہ کرتا ہوں۔',
      hi: 'मैं अल्लाह महान से क्षमा माँगता हूँ, जिसके सिवा कोई पूज्य नहीं, जो सदा जीवित और सबको क़ायम रखने वाला है, और मैं उसी की ओर तौबा करता हूँ।'
    }
  ];

  global.DUAS = { CATEGORIES: CATEGORIES, LIST: DUAS };
})(window);
