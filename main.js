/* ==========================================================================
   BEST CLOTHES — Light/Dark Mode, UZ/EN/RU Tarjima, Savatcha va 5 Sahifa Mantiqi
   ========================================================================== */

(() => {
  'use strict';

  const CLOTHES_CATALOG = [
    {
      id: 'bc-201',
      name: 'Oversize Denim Kurtka Sky Blue',
      category: 'outerwear',
      categoryLabel: 'Ustki kiyim',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 489000,
      oldPrice: 560000,
      discount: true,
      inStock: true,
      rating: '4.9 (164)',
      specs: "100% zich paxta denim • S, M, L, XL",
      material: '100% Heavy Cotton Denim (410 GSM)',
      care: "30°C da teskari ag'darib yuvish tavsiya etiladi",
      image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-202',
      name: 'Yorqin Blazer Kostyum Coral Pink',
      category: 'women',
      categoryLabel: 'Ayollar',
      sizes: ['XS', 'S', 'M', 'L'],
      price: 640000,
      oldPrice: 750000,
      discount: true,
      inStock: true,
      rating: '4.9 (142)',
      specs: "Premium viskoza va zig'ir • XS, S, M, L",
      material: "65% Viskoza, 35% Tabiiy Zig'ir",
      care: "Nozik rejim yoki bug'li tozalash",
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-203',
      name: 'Premium Fleece Xudi Electric Violet',
      category: 'hoodies',
      categoryLabel: 'Xudi',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 320000,
      oldPrice: 375000,
      discount: true,
      inStock: true,
      rating: '4.8 (208)',
      specs: '380 GSM qalin paxta futer • S, M, L, XL',
      material: '100% Organic Cotton Fleece (380 GSM)',
      care: "30°C da yumshoq yuvish, oqartirgich ishlatilmasin",
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-204',
      name: "Klassik Oxford Ko'ylak Pure White",
      category: 'men',
      categoryLabel: 'Erkaklar',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 275000,
      oldPrice: 315000,
      discount: true,
      inStock: true,
      rating: '4.9 (119)',
      specs: '100% tabiiy paxta • Slim & Regular Fit',
      material: '100% Combed Oxford Cotton',
      care: "O'rta haroratda oson dazmollanadi",
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-205',
      name: "Yozgi Midi Ko'ylak Sunshine Yellow",
      category: 'women',
      categoryLabel: 'Ayollar',
      sizes: ['XS', 'S', 'M', 'L'],
      price: 395000,
      oldPrice: 450000,
      discount: true,
      inStock: true,
      rating: '4.8 (94)',
      specs: "Yengil zig'ir va viskoza • XS, S, M, L",
      material: "70% Zig'ir, 30% Viskoza",
      care: "30°C da qo'lda yoki nozik rejimda yuvish",
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-206',
      name: 'Bomber Kurtka Emerald Green',
      category: 'outerwear',
      categoryLabel: 'Ustki kiyim',
      sizes: ['M', 'L', 'XL'],
      price: 520000,
      oldPrice: 590000,
      discount: true,
      inStock: true,
      rating: '4.9 (112)',
      specs: 'Shamolga chidamli mato • M, L, XL',
      material: 'Suv va shamoldan himoyalovchi texnik mato',
      care: 'Artish yoki 30°C nozik rejim',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-207',
      name: 'Heavyweight Futbolka Neon Cyan',
      category: 'men',
      categoryLabel: 'Erkaklar',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 185000,
      oldPrice: null,
      discount: false,
      inStock: true,
      rating: '4.8 (156)',
      specs: '100% organic paxta • 240 GSM zichlik',
      material: '100% Ring-Spun Organic Cotton',
      care: '30°C da yuvish, shaklini saqlaydi',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-208',
      name: 'Zip-Up Svitshot Sunset Orange',
      category: 'hoodies',
      categoryLabel: 'Xudi',
      sizes: ['XS', 'S', 'M', 'L'],
      price: 345000,
      oldPrice: null,
      discount: false,
      inStock: true,
      rating: '4.7 (88)',
      specs: 'Yumshoq paxta trikotaj • Ikki tomonlama zamok',
      material: '85% Paxta, 15% Elastan/Poliester',
      care: '30°C da yuvish tavsiya etiladi',
      image: 'https://images.unsplash.com/photo-1578587018452-892b83fd3b75?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-209',
      name: 'Wide-Leg Jinsi Shim Indigo Blue',
      category: 'denim',
      categoryLabel: 'Jinsi',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 410000,
      oldPrice: 455000,
      discount: true,
      inStock: true,
      rating: '4.9 (131)',
      specs: "Qulay keng bichim • S, M, L, XL",
      material: '98% Denim Paxta, 2% Elastan',
      care: "30°C da alohida yoki o'xshash ranglar bilan yuvish",
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-210',
      name: 'Kardigan Svitshot Berry Magenta',
      category: 'women',
      categoryLabel: 'Ayollar',
      sizes: ['XS', 'S', 'M'],
      price: 360000,
      oldPrice: null,
      discount: false,
      inStock: true,
      rating: '4.8 (77)',
      specs: "Mayin to'qima mato • XS, S, M",
      material: 'Soft Knit Viscose & Cotton Blend',
      care: 'Yassi holatda quritish tavsiya etiladi',
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-211',
      name: 'Chinos Shim Olive Khaki',
      category: 'men',
      categoryLabel: 'Erkaklar',
      sizes: ['M', 'L', 'XL'],
      price: 355000,
      oldPrice: 385000,
      discount: true,
      inStock: true,
      rating: '4.7 (68)',
      specs: 'Elastik paxta twill • M, L, XL',
      material: '97% Cotton Twill, 3% Spandex',
      care: '30°C da mashinada yuvish mumkin',
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'bc-212',
      name: 'Sport Kostyum Active Cobalt',
      category: 'denim',
      categoryLabel: 'Sport',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 465000,
      oldPrice: null,
      discount: false,
      inStock: true,
      rating: '4.9 (104)',
      specs: 'Harakatga qulay elastik mato • S, M, L, XL',
      material: 'Breathable Active Stretch Fabric',
      care: "30°C da tez quriydigan rejim",
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80'
    }
  ];

  // 3 ta til lug'ati: UZ / EN / RU
  const I18N = {
    uz: {
      meta_title_index: "Best Clothes | Zamonaviy Kiyimlar va Yorqin Moda Do'koni",
      meta_title_products: 'Kiyimlar Katalogi | Best Clothes',
      meta_title_lookbook: 'Lookbook Obrazlar | Best Clothes',
      meta_title_about: 'Biz Haqimizda | Best Clothes',
      meta_title_contact: 'Aloqa va Filiallar | Best Clothes',
      promo_pill: 'YANGI FASL 2026',
      promo_pill_cat: 'KATALOG 2026',
      promo_pill_look: 'LOOKBOOK 2026',
      promo_pill_about: 'BEST CLOTHES STUDIO',
      promo_pill_contact: 'ALOQA MARKAZI',
      promo_text: "500 000 so'mdan yuqori xaridlarga Toshkent bo'ylab bepul kuryer va uyda kiyib ko'rish xizmati!",
      promo_link: "Kolleksiyani ko'rish →",
      promo_link_size: "O'lchamni aniqlash →",
      brand_sub: 'FASHION & STYLE',
      nav_home: 'Bosh sahifa',
      nav_products: 'Kiyimlar',
      nav_lookbook: 'Lookbook',
      nav_about: 'Biz haqimizda',
      nav_contact: 'Aloqa',
      cart_label: 'Savatcha',
      hero_eyebrow: 'TABIIY MATOLAR VA CHEKLANGAN DIZAYNERLIK KOLLEKSIYASI',
      hero_title_1: "O'z uslubingizni",
      hero_title_2: ' yorqin ranglarda ',
      hero_title_3: 'namoyon eting',
      hero_subtitle:
        "Best Clothes bilan har kungi obrazingizni yangilang: 100% paxta xudilar, klassik kurtkalar, zamonaviy ko'ylaklar va qulay kundalik liboslar. Light va Dark rejimda qulay ko'ring, 3 tilda o'qing.",
      cta_catalog: "Katalogni ko'rish",
      cta_lookbook: 'Lookbook obrazlar',
      stat_customers: 'Doimiy xaridorlar',
      stat_fabric: 'Tabiiy va sifatli mato',
      days_word: 'kun',
      pages_word: 'sahifa',
      stat_exchange: "O'lchamni bepul almashtirish",
      hero_badge_1: 'Nafas oluvchi yumshoq mato',
      hero_badge_2: "Uyda kiyib ko'rish xizmati",
      showcase_title: 'Vibrant Street & Casual Look',
      showcase_desc: 'Erkaklar va ayollar uchun universal kapsula',
      price_from: 'Narxlar',
      showcase_price: "185 000 so'mdan",
      cat_women: 'Ayollar kiyimi',
      cat_men: 'Erkaklar kiyimi',
      cat_outerwear: 'Kurtka va Paltolar',
      cat_hoodies: 'Xudi va Svitshot',
      cat_denim: 'Jinsi va Sport',
      cat_women_short: 'Ayollar',
      cat_men_short: 'Erkaklar',
      cat_outerwear_short: 'Ustki kiyim',
      cat_hoodies_short: 'Xudi',
      bestsellers_kicker: 'BESTSELLERS',
      bestsellers_title: "Eng ko'p xarid qilinayotgan liboslar",
      tab_all: 'Barchasi',
      tab_women: 'Ayollar',
      tab_men: 'Erkaklar',
      tab_outerwear: 'Ustki kiyim',
      tab_hoodies: 'Xudi',
      p201_specs: '100% zich paxta denim • S, M, L, XL',
      p202_specs: "Premium viskoza va zig'ir • XS, S, M, L",
      p203_specs: '380 GSM qalin paxta futer • S, M, L, XL',
      p204_specs: '100% tabiiy paxta • Slim & Regular Fit',
      p205_specs: "Yengil zig'ir va viskoza • XS, S, M, L",
      p206_specs: 'Shamolga chidamli mato • M, L, XL',
      btn_add_cart: 'Savatchaga',
      btn_view: "Ko'rish",
      btn_all_catalog: "Barcha kolleksiyani katalogda ko'rish →",
      banner_pill: "TOTAL LOOK TO'PLAMI",
      banner_title: '3 ta kiyim xarid qiling — 4-chisini mutlaqo bepul oling!',
      banner_desc:
        "Garderobingizni yangilashning eng foydali usuli: xudi, futbolka, jinsi shim yoki kurtkalarni birlashtiring va maxsus sovg'aga ega bo'ling.",
      banner_btn_1: "To'plam yig'ish",
      banner_btn_2: 'Aloqa markazi',
      step1_t: "Uyda kiyib ko'rish",
      step1_d: 'Kuryer bir nechta o\'lcham olib keladi, mosini tanlaysiz',
      step2_t: '14 kunlik almashtirish',
      step2_d: "O'lcham yoki rang to'g'ri kelmasa, osongina almashtiramiz",
      step3_t: 'Light & Dark + 3 Til',
      step3_d: "Saytni o'zingizga mos rejim va tilda boshqaring",
      adv_kicker: 'BIZNING USTUNLIKLAR',
      adv_title: 'Nima uchun xaridorlar Best Clothes ni tanlaydi?',
      adv1_t: 'Tabiiy va Yuvilishga Chidamli',
      adv1_d: "Matolarimiz ko'p marta yuvilgandan keyin ham rangini va shaklini saqlaydi.",
      adv2_t: "Uyda Kiyib Ko'rish",
      adv2_d: "Toshkent bo'ylab qo'shimcha o'lcham bilan yetkazib berish xizmati.",
      adv3_t: "Aqlli O'lcham Yordamchisi",
      adv3_d: "Bo'y va vaznga qarab aniq o'lchamni darhol hisoblab beramiz.",
      adv4_t: 'Light / Dark + UZ / EN / RU',
      adv4_d: "Kunduzgi va tungi rejim hamda uch tilda to'liq interfeys.",
      rev_kicker: 'MIJOZLAR FIKRI',
      rev_title: 'Xaridorlarimiz uslubimiz haqida nima deydi?',
      rev1_q:
        '"Coral Pink blazer kostyumni buyurtma qildim. Mato sifati va tikilishi a\'lo darajada! Uyda kiyib ko\'rib M o\'lchamni tanladim."',
      rev2_q:
        '"Electric Violet xudi va oversize denim kurtka oldim. Rangi juda yorqin, ichidagi paxtasi yumshoq. Yuvgandan keyin ham kichraymadi."',
      rev3_q:
        '"Samarqandga tez yetib keldi. Saytda Dark mode va ingliz/rus tillarini almashtirish juda qulay ekan."',
      loc_tashkent_1: "Toshkent, Mirzo Ulug'bek",
      loc_tashkent_2: 'Toshkent, Yunusobod',
      loc_samarkand: 'Samarqand shahri',
      faq_kicker: "KO'P BERILADIGAN SAVOLLAR",
      faq_title: "Buyurtma va o'lcham tanlash bo'yicha javoblar",
      faq1_q: "O'lcham menga to'g'ri kelmasa almashtirsam bo'ladimi?",
      faq1_a:
        "Albatta! Xarid qilingan kundan boshlab 14 kun ichida kiyimni boshqa o'lcham yoki modelga bepul almashtirib beramiz.",
      faq2_q: "Toshkentda uyda kiyib ko'rish xizmati qanday ishlaydi?",
      faq2_a:
        "Kuryerimiz qo'shni o'lchamni ham olib boradi — kiyib ko'rib, mosini tanlab to'lov qilasiz.",
      faq3_q: "Saytda til va Light/Dark rejimni qanday o'zgartirish mumkin?",
      faq3_a:
        "Yuqori paneldagi UZ / EN / RU tugmalari orqali tilni va oy/quyosh belgisi orqali Light/Dark rejimni bir zumda o'zgartirishingiz mumkin.",
      news_title: "Yangi kolleksiyalar va chegirmalarni o'tkazib yubormang!",
      news_desc: "Manzilingizni qoldiring — birinchi buyurtmangizga 15% chegirma promokodini oling.",
      news_btn: 'Promokod olish',
      footer_desc:
        "O'zbekistondagi zamonaviy va yorqin kiyim-kechaklar brendi. Har bir fasl uchun qulay va sifatli liboslar.",
      addr_main: "📍 Toshkent, Oybek ko'chasi, 24",
      footer_pages: 'Sahifalar',
      footer_cats: 'Kategoriyalar',
      footer_hours: 'Ish vaqti',
      hours_daily: 'Dushanba – Yakshanba: 10:00 – 22:00',
      hours_online: 'Onlayn buyurtmalar: 24/7',
      hours_exchange: 'Almashtirish kafolati: 14 kun',
      rights: 'Barcha huquqlar himoyalangan.',
      cart_title: 'Xarid savatchasi',
      cart_empty: "Savatchangiz hozircha bo'sh.",
      cart_total: 'Jami summa:',
      checkout_btn: 'Buyurtmani rasmiylashtirish',
      cat_page_title: 'Yorqin va qulay liboslar katalogi',
      cat_page_desc:
        "Tabiiy paxta, zig'ir va zamonaviy matolardan tikilgan ayollar, erkaklar, ustki kiyim va streetwear modellari.",
      filter_title: 'Filtrlar',
      filter_reset: 'Tozalash',
      filter_cat: 'Kategoriya',
      filter_size: "O'lcham",
      filter_max_price: 'Maksimal narx',
      filter_special: 'Maxsus tanlov',
      filter_discount_only: 'Faqat chegirmadagi liboslar',
      filter_in_stock: 'Sotuvda mavjud',
      sidebar_look_t: 'Tayyor yorqin obrazlar',
      sidebar_look_d: 'Stilistlarimiz tanlagan to\'plamlarni ko\'ring va savatchaga qo\'shing.',
      showing_label: "Ko'rsatilmoqda:",
      items_label: 'ta kiyim modeli',
      sort_label: 'Saralash:',
      sort_featured: "Ommabopligi bo'yicha",
      sort_price_asc: 'Narx: Arzondan qimmatga',
      sort_price_desc: 'Narx: Qimmatdan arzonga',
      sort_name_asc: 'Nomi: A – Z',
      no_results_t: 'Tanlangan filtrlar bo\'yicha kiyim topilmadi',
      no_results_d: "Filtrlarni o'zgartiring yoki barcha kolleksiyani qayta ko'rsating.",
      no_results_btn: "Barcha kiyimlarni ko'rsatish",
      calc_kicker: "AQLLI O'LCHAM YORDAMCHISI",
      calc_title: "Sizga mos kiyim o'lchamini 10 soniyada aniqlaymiz",
      calc_desc:
        "Bo'yingiz va vazningizni kiriting — Best Clothes kolleksiyasi uchun tavsiya etiladigan o'lchamni ko'rsatamiz.",
      calc_p1: '✓ Klassik va oversize uslub tafovuti hisobga olinadi',
      calc_p2: "✓ Toshkentda kuryer orqali kiyib ko'rish imkoni",
      calc_p3: '✓ 14 kun ichida bepul almashtirish kafolati',
      calc_height: "Bo'yingiz (sm):",
      calc_weight: 'Vazningiz (kg):',
      calc_result_label: "Tavsiya etilgan o'lcham:",
      calc_back_btn: 'Katalogga qaytish',
      look_page_title: "Tayyor yorqin obrazlar va kapsula to'plamlari",
      look_page_desc:
        'Stilistlarimiz tomonidan bir-biriga moslangan kiyim kombinatsiyalari.',
      look1_title: 'Sky Denim & Neon Street',
      look1_desc: 'Shahar sayri va faol kun uchun jinsi kurtka, yorqin futbolka va keng jinsi shim uyg\'unligi.',
      look2_title: 'Coral Blazer & Berry Knit',
      look2_desc: 'Zamonaviy uchrashuvlar, ofis va kechki sayr uchun yorqin marjon va malina ranglari.',
      look3_title: 'Electric Violet & Active',
      look3_desc: 'Qulaylikni yoqtiruvchilar uchun qalin paxta xudi, bomber kurtka va sport kostyumi.',
      btn_add_look: 'Obrazni savatchaga',
      about_page_title: 'Yorqin ranglar va qulaylikni birlashtirgan kiyim brendi',
      about_page_desc:
        "Best Clothes — har kuni o'zini ishonchli va erkin his qilishni istaganlar uchun yaratilgan zamonaviy kiyim-kechak do'koni.",
      about_badge_sub: 'Tanlangan obrazlar va liboslar',
      about_kicker: 'BIZNING FALSAFAMIZ',
      about_h2: "Kundalik kiyim ham ilhomlantiruvchi va yorqin bo'lishi kerak",
      about_p1:
        "Best Clothes har bir kolleksiyani fasl iqlimi, harakat erkinligi va yorqin ranglar uyg'unligini hisobga olgan holda shakllantiradi.",
      about_p2:
        "Saytimizda Light va Dark rejim hamda O'zbek, Ingliz va Rus tillari mavjud — har qanday foydalanuvchi uchun qulay.",
      metric_1: "Tabiiy paxta va zig'ir ulushi",
      metric_2: "O'lchamni bepul almashtirish",
      metric_3: "To'liq interaktiv veb-sayt",
      metric_4: "Xaridorlar o'rtacha bahosi",
      qc_kicker: 'SIFAT STANDARTI',
      qc_title: 'Vitrinaga chiqadigan har bir kiyim 4 bosqichda tekshiriladi',
      qc1_t: 'Mato zichligi va tarkibi',
      qc1_d: 'Xudi, futbolka va kurtkalar uchun matoning gramajini va ip sifatini tekshiramiz.',
      qc2_t: 'Rang mustahkamligi testi',
      qc2_d: "Yorqin ranglarning yuvish va quyosh nurida o'chmasligini sinovdan o'tkazamiz.",
      qc3_t: 'Chok va furnitura nazorati',
      qc3_d: 'Har bir tugma, zamok, elastik manjet va ichki chok puxta tekshiriladi.',
      qc4_t: "Bug'lash va gigiyenik qadoq",
      qc4_d: "Har bir buyurtma bug'da dazmollanib, toza va qulay qadoqda topshiriladi.",
      contact_page_title: "Biz bilan bog'laning va shourumlarimizga tashrif buyuring",
      contact_page_desc:
        "O'lcham tanlash, uyda kiyib ko'rish buyurtmasi yoki almashtirish bo'yicha savollaringiz bormi? Stilist va operatorlarimiz doim aloqada.",
      branches_kicker: 'SHOURUMLARIMIZ',
      branches_title: 'Toshkent shahridagi Best Clothes manzillari',
      branch_main_tag: 'ASOSIY SHOURUM',
      branch_center_tag: 'MARKAZIY FILIAL',
      branch_street_tag: 'STREETWEAR HUB',
      branch1_t: "Oybek ko'chasidagi flagman do'kon",
      branch1_a: "📍 Mirobod tumani, Oybek ko'chasi, 24",
      branch1_m: "To'liq kolleksiya va kiyib ko'rish xonalari",
      branch2_t: 'Shayxontohur / Navoiy studiyasi',
      branch2_a: '📍 Shayxontohur tumani, Navoiy shoh ko\'chasi, 38',
      branch2_m: 'Ayollar va erkaklar yangi kapsulalari',
      branch3_t: 'Yunusobod filiali',
      branch3_a: '📍 Yunusobod tumani, Amir Temur shoh ko\'chasi, 108',
      branch3_m: 'Xudilar, kurtkalar va sport liboslari',
      label_hours: 'Ish vaqti:',
      label_phone: 'Telefon:',
      form_kicker: 'TEZKOR MUROJAAT',
      form_title: "Stilist yoki operator bilan bog'laning",
      form_desc:
        "Ismingiz va telefon raqamingizni yuboring — mutaxassisimiz o'lcham, yetkazish yoki obraz tanlash bo'yicha javob beradi.",
      direct_call: 'Call-markaz:',
      direct_tg: 'Telegram:',
      field_name: 'Ismingiz',
      field_phone: 'Telefon raqamingiz',
      field_topic: 'Murojaat mavzusi',
      topic_size: "O'lcham tanlash",
      topic_fitting: "Uyda kiyib ko'rish",
      topic_exchange: "O'lcham almashtirish",
      field_msg: 'Xabar',
      btn_send: 'Yuborish'
    },
    en: {
      meta_title_index: 'Best Clothes | Modern Apparel & Vibrant Fashion Store',
      meta_title_products: 'Clothing Catalog | Best Clothes',
      meta_title_lookbook: 'Lookbook Outfits | Best Clothes',
      meta_title_about: 'About Us | Best Clothes',
      meta_title_contact: 'Contact & Stores | Best Clothes',
      promo_pill: 'NEW SEASON 2026',
      promo_pill_cat: 'CATALOG 2026',
      promo_pill_look: 'LOOKBOOK 2026',
      promo_pill_about: 'BEST CLOTHES STUDIO',
      promo_pill_contact: 'SUPPORT CENTER',
      promo_text: 'Free courier & home try-on across Tashkent on orders over 500,000 UZS!',
      promo_link: 'Explore collection →',
      promo_link_size: 'Find your size →',
      brand_sub: 'FASHION & STYLE',
      nav_home: 'Home',
      nav_products: 'Shop',
      nav_lookbook: 'Lookbook',
      nav_about: 'About',
      nav_contact: 'Contact',
      cart_label: 'Cart',
      hero_eyebrow: 'NATURAL FABRICS & LIMITED DESIGNER CAPSULE',
      hero_title_1: 'Express your style in',
      hero_title_2: ' vibrant colors ',
      hero_title_3: 'every day',
      hero_subtitle:
        'Refresh your everyday wardrobe with Best Clothes: 100% cotton hoodies, classic jackets, dresses, and comfortable essentials. Switch Light/Dark mode and browse in 3 languages.',
      cta_catalog: 'Browse Catalog',
      cta_lookbook: 'Lookbook Outfits',
      stat_customers: 'Happy customers',
      stat_fabric: 'Natural & durable fabric',
      days_word: 'days',
      pages_word: 'pages',
      stat_exchange: 'Free size exchange',
      hero_badge_1: 'Breathable soft cotton',
      hero_badge_2: 'Home try-on service',
      showcase_title: 'Vibrant Street & Casual Look',
      showcase_desc: 'Universal capsule for women and men',
      price_from: 'Prices',
      showcase_price: 'From 185,000 UZS',
      cat_women: 'Women',
      cat_men: 'Men',
      cat_outerwear: 'Jackets & Coats',
      cat_hoodies: 'Hoodies & Sweatshirts',
      cat_denim: 'Denim & Activewear',
      cat_women_short: 'Women',
      cat_men_short: 'Men',
      cat_outerwear_short: 'Outerwear',
      cat_hoodies_short: 'Hoodies',
      bestsellers_kicker: 'BESTSELLERS',
      bestsellers_title: 'Most popular pieces right now',
      tab_all: 'All',
      tab_women: 'Women',
      tab_men: 'Men',
      tab_outerwear: 'Outerwear',
      tab_hoodies: 'Hoodies',
      p201_specs: '100% heavy cotton denim • S, M, L, XL',
      p202_specs: 'Premium viscose & linen • XS, S, M, L',
      p203_specs: '380 GSM cotton fleece • S, M, L, XL',
      p204_specs: '100% natural cotton • Slim & Regular Fit',
      p205_specs: 'Light linen & viscose • XS, S, M, L',
      p206_specs: 'Wind-resistant fabric • M, L, XL',
      btn_add_cart: 'Add to cart',
      btn_view: 'View',
      btn_all_catalog: 'View full collection in catalog →',
      banner_pill: 'TOTAL LOOK BUNDLE',
      banner_title: 'Buy 3 items — get the 4th item completely free!',
      banner_desc:
        'Mix and match hoodies, tees, denim, and jackets to refresh your wardrobe and unlock special bundle perks.',
      banner_btn_1: 'Build your look',
      banner_btn_2: 'Contact us',
      step1_t: 'Home try-on',
      step1_d: 'Courier brings extra sizes so you pick the best fit',
      step2_t: '14-day exchange',
      step2_d: 'Easy size or color exchange within 14 days',
      step3_t: 'Light & Dark + 3 Langs',
      step3_d: 'Customize theme and language anytime',
      adv_kicker: 'WHY BEST CLOTHES',
      adv_title: 'Why shoppers choose Best Clothes',
      adv1_t: 'Natural & Colorfast',
      adv1_d: 'Our fabrics keep their vivid color and shape wash after wash.',
      adv2_t: 'Home Try-On',
      adv2_d: 'Extra size delivery option across Tashkent.',
      adv3_t: 'Smart Size Finder',
      adv3_d: 'Instant size recommendation based on height and weight.',
      adv4_t: 'Light / Dark + UZ / EN / RU',
      adv4_d: 'Day/night mode and full 3-language interface.',
      rev_kicker: 'REVIEWS',
      rev_title: 'What our customers say',
      rev1_q:
        '"Ordered the Coral Pink blazer suit. Great fabric and stitching! Tried it at home and picked size M."',
      rev2_q:
        '"Got the Electric Violet hoodie and oversize denim jacket. Vibrant color, super soft cotton inside."',
      rev3_q:
        '"Fast delivery to Samarkand. Dark mode and switching between UZ, EN, and RU works smoothly."',
      loc_tashkent_1: 'Tashkent, Mirzo Ulugbek',
      loc_tashkent_2: 'Tashkent, Yunusabad',
      loc_samarkand: 'Samarkand city',
      faq_kicker: 'FAQ',
      faq_title: 'Answers on sizing, orders & exchanges',
      faq1_q: 'Can I exchange an item if the size does not fit?',
      faq1_a: 'Yes! You can exchange for another size or style within 14 days of purchase.',
      faq2_q: 'How does home try-on work in Tashkent?',
      faq2_a: 'Our courier can bring an adjacent size so you can try it on before paying.',
      faq3_q: 'How do I switch languages and Light/Dark mode?',
      faq3_a: 'Use the UZ / EN / RU buttons and the moon/sun button in the top header.',
      news_title: 'Do not miss new drops and offers!',
      news_desc: 'Leave your contact and get a 15% promo code for your first order.',
      news_btn: 'Get promo code',
      footer_desc:
        'Modern and vibrant apparel brand in Uzbekistan. Comfortable and durable outfits for every season.',
      addr_main: '📍 Tashkent, Oybek street, 24',
      footer_pages: 'Pages',
      footer_cats: 'Categories',
      footer_hours: 'Hours',
      hours_daily: 'Mon – Sun: 10:00 – 22:00',
      hours_online: 'Online orders: 24/7',
      hours_exchange: 'Exchange policy: 14 days',
      rights: 'All rights reserved.',
      cart_title: 'Shopping cart',
      cart_empty: 'Your cart is currently empty.',
      cart_total: 'Total:',
      checkout_btn: 'Proceed to checkout',
      cat_page_title: 'Vibrant & comfortable apparel catalog',
      cat_page_desc:
        'Women, men, outerwear, and streetwear crafted from natural cotton, linen, and modern textiles.',
      filter_title: 'Filters',
      filter_reset: 'Reset',
      filter_cat: 'Category',
      filter_size: 'Size',
      filter_max_price: 'Max price',
      filter_special: 'Highlights',
      filter_discount_only: 'Discounted items only',
      filter_in_stock: 'In stock',
      sidebar_look_t: 'Ready-to-wear looks',
      sidebar_look_d: 'Explore styled outfits and add them to your cart.',
      showing_label: 'Showing:',
      items_label: 'models',
      sort_label: 'Sort by:',
      sort_featured: 'Featured',
      sort_price_asc: 'Price: Low to High',
      sort_price_desc: 'Price: High to Low',
      sort_name_asc: 'Name: A – Z',
      no_results_t: 'No items match your selected filters',
      no_results_d: 'Adjust your filters or view the entire collection.',
      no_results_btn: 'Show all items',
      calc_kicker: 'SMART SIZE FINDER',
      calc_title: 'Find your recommended size in 10 seconds',
      calc_desc:
        'Enter your height and weight to see the recommended Best Clothes size.',
      calc_p1: '✓ Accounts for classic vs. oversize cut',
      calc_p2: '✓ Home try-on option in Tashkent',
      calc_p3: '✓ Free exchange within 14 days',
      calc_height: 'Height (cm):',
      calc_weight: 'Weight (kg):',
      calc_result_label: 'Recommended size:',
      calc_back_btn: 'Back to catalog',
      look_page_title: 'Curated vibrant outfits & capsule sets',
      look_page_desc:
        'Stylist-matched combinations. Add a full outfit to your cart in one click.',
      look1_title: 'Sky Denim & Neon Street',
      look1_desc: 'Denim jacket, bright tee, and wide-leg jeans for city walks.',
      look2_title: 'Coral Blazer & Berry Knit',
      look2_desc: 'Vibrant coral and berry tones for meetings, office, and evenings.',
      look3_title: 'Electric Violet & Active',
      look3_desc: 'Heavy cotton hoodie, bomber jacket, and active set for comfort.',
      btn_add_look: 'Add look to cart',
      about_page_title: 'Apparel brand uniting vivid color and comfort',
      about_page_desc:
        'Best Clothes is a modern clothing store built for confidence, ease, and expressive everyday style.',
      about_badge_sub: 'Curated looks & garments',
      about_kicker: 'OUR PHILOSOPHY',
      about_h2: 'Everyday clothing should be inspiring and vibrant',
      about_p1:
        'We design every collection around season weather, freedom of movement, and vivid color harmony.',
      about_p2:
        'Enjoy Light and Dark modes plus full Uzbek, English, and Russian language support.',
      metric_1: 'Natural cotton & linen share',
      metric_2: 'Free size exchange window',
      metric_3: 'Full multi-page website',
      metric_4: 'Average customer rating',
      qc_kicker: 'QUALITY STANDARD',
      qc_title: 'Every garment passes 4 quality checkpoints',
      qc1_t: 'Fabric weight & composition',
      qc1_d: 'We test GSM density and yarn quality for hoodies, tees, and jackets.',
      qc2_t: 'Colorfastness check',
      qc2_d: 'Vibrant dyes are tested to stay rich through washing and sunlight.',
      qc3_t: 'Stitch & trim inspection',
      qc3_d: 'Buttons, zippers, cuffs, and seams are carefully inspected.',
      qc4_t: 'Steaming & hygienic pack',
      qc4_d: 'Each order is steamed and packed cleanly before dispatch.',
      contact_page_title: 'Get in touch & visit our showrooms',
      contact_page_desc:
        'Questions about sizing, home try-on, or exchanges? Our stylists and support team are ready to help.',
      branches_kicker: 'OUR STORES',
      branches_title: 'Best Clothes locations in Tashkent',
      branch_main_tag: 'FLAGSHIP STORE',
      branch_center_tag: 'CENTRAL STUDIO',
      branch_street_tag: 'STREETWEAR HUB',
      branch1_t: 'Oybek Flagship Store',
      branch1_a: '📍 Mirabad district, Oybek street, 24',
      branch1_m: 'Full collection & fitting rooms',
      branch2_t: 'Shaykhantohur / Navoi Studio',
      branch2_a: '📍 Shaykhantohur district, Navoi avenue, 38',
      branch2_m: 'New womenswear & menswear capsules',
      branch3_t: 'Yunusabad Branch',
      branch3_a: '📍 Yunusabad district, Amir Temur avenue, 108',
      branch3_m: 'Hoodies, jackets & activewear',
      label_hours: 'Hours:',
      label_phone: 'Phone:',
      form_kicker: 'QUICK INQUIRY',
      form_title: 'Talk to a stylist or support specialist',
      form_desc:
        'Leave your name and phone number — our team will assist with sizing, delivery, or styling.',
      direct_call: 'Call center:',
      direct_tg: 'Telegram:',
      field_name: 'Your name',
      field_phone: 'Phone number',
      field_topic: 'Topic',
      topic_size: 'Size advice',
      topic_fitting: 'Home try-on',
      topic_exchange: 'Size exchange',
      field_msg: 'Message',
      btn_send: 'Send'
    },
    ru: {
      meta_title_index: 'Best Clothes | Современная Одежда и Яркий Стиль',
      meta_title_products: 'Каталог Одежды | Best Clothes',
      meta_title_lookbook: 'Лукбук Образы | Best Clothes',
      meta_title_about: 'О Нас | Best Clothes',
      meta_title_contact: 'Контакты и Магазины | Best Clothes',
      promo_pill: 'НОВЫЙ СЕЗОН 2026',
      promo_pill_cat: 'КАТАЛОГ 2026',
      promo_pill_look: 'ЛУКБУК 2026',
      promo_pill_about: 'BEST CLOTHES STUDIO',
      promo_pill_contact: 'ЦЕНТР ПОДДЕРЖКИ',
      promo_text: 'Бесплатная доставка и примерка дома по Ташкенту при заказе от 500 000 сум!',
      promo_link: 'Смотреть коллекцию →',
      promo_link_size: 'Подобрать размер →',
      brand_sub: 'FASHION & STYLE',
      nav_home: 'Главная',
      nav_products: 'Каталог',
      nav_lookbook: 'Лукбук',
      nav_about: 'О бренде',
      nav_contact: 'Контакты',
      cart_label: 'Корзина',
      hero_eyebrow: 'НАТУРАЛЬНЫЕ ТКАНИ И ЛИМИТИРОВАННАЯ КОЛЛЕКЦИЯ',
      hero_title_1: 'Подчеркните стиль в',
      hero_title_2: ' ярких красках ',
      hero_title_3: 'каждый день',
      hero_subtitle:
        'Обновите гардероб с Best Clothes: худи из плотного хлопка, куртки, платья и базовая одежда. Переключайте Light/Dark тему и 3 языка.',
      cta_catalog: 'Открыть каталог',
      cta_lookbook: 'Образы лукбука',
      stat_customers: 'Довольных покупателей',
      stat_fabric: 'Натуральные ткани',
      days_word: 'дней',
      pages_word: 'страниц',
      stat_exchange: 'Бесплатный обмен размера',
      hero_badge_1: 'Дышащий мягкий хлопок',
      hero_badge_2: 'Примерка дома',
      showcase_title: 'Vibrant Street & Casual Look',
      showcase_desc: 'Универсальная капсула для женщин и мужчин',
      price_from: 'Цены',
      showcase_price: "От 185 000 so'm",
      cat_women: 'Женская одежда',
      cat_men: 'Мужская одежда',
      cat_outerwear: 'Куртки и пальто',
      cat_hoodies: 'Худи и свитшоты',
      cat_denim: 'Деним и спорт',
      cat_women_short: 'Женское',
      cat_men_short: 'Мужское',
      cat_outerwear_short: 'Верхняя одежда',
      cat_hoodies_short: 'Худи',
      bestsellers_kicker: 'ХИТЫ ПРОДАЖ',
      bestsellers_title: 'Самые популярные модели сезона',
      tab_all: 'Все',
      tab_women: 'Женское',
      tab_men: 'Мужское',
      tab_outerwear: 'Верхняя одежда',
      tab_hoodies: 'Худи',
      p201_specs: '100% плотный деним • S, M, L, XL',
      p202_specs: 'Вискоза и лен • XS, S, M, L',
      p203_specs: '380 GSM хлопковый футер • S, M, L, XL',
      p204_specs: '100% хлопок • Slim & Regular Fit',
      p205_specs: 'Легкий лен и вискоза • XS, S, M, L',
      p206_specs: 'Ветрозащитная ткань • M, L, XL',
      btn_add_cart: 'В корзину',
      btn_view: 'Обзор',
      btn_all_catalog: 'Смотреть весь каталог →',
      banner_pill: 'TOTAL LOOK СЕТ',
      banner_title: 'Купите 3 вещи — 4-ю получите в подарок!',
      banner_desc:
        'Сочетайте худи, футболки, деним и куртки, чтобы выгодно обновить гардероб.',
      banner_btn_1: 'Собрать образ',
      banner_btn_2: 'Связаться с нами',
      step1_t: 'Примерка дома',
      step1_d: 'Курьер привезет соседний размер для примерки',
      step2_t: 'Обмен за 14 дней',
      step2_d: 'Легко поменяем размер или цвет в течение 14 дней',
      step3_t: 'Light & Dark + 3 Языка',
      step3_d: 'Удобная тема и выбор языка в один клик',
      adv_kicker: 'НАШИ ПРЕИМУЩЕСТВА',
      adv_title: 'Почему выбирают Best Clothes',
      adv1_t: 'Стойкость цвета и формы',
      adv1_d: 'Ткани сохраняют насыщенный цвет и форму после стирок.',
      adv2_t: 'Примерка при доставке',
      adv2_d: 'Удобная примерка заказа по Ташкенту.',
      adv3_t: 'Подбор размера',
      adv3_d: 'Быстрая рекомендация размера по росту и весу.',
      adv4_t: 'Light / Dark + UZ / EN / RU',
      adv4_d: 'Светлая/темная тема и интерфейс на 3 языках.',
      rev_kicker: 'ОТЗЫВЫ',
      rev_title: 'Что говорят наши покупатели',
      rev1_q:
        '"Заказала коралловый блейзер. Отличный пошив и ткань, дома примерила и выбрала размер M."',
      rev2_q:
        '"Взял фиолетовое худи и джинсовую куртку оверсайз. Яркий цвет и мягкий хлопок."',
      rev3_q:
        '"Быстро доставили в Самарканд. Очень удобно переключать темную тему и языки."',
      loc_tashkent_1: 'Ташкент, Мирзо-Улугбек',
      loc_tashkent_2: 'Ташкент, Юнусабад',
      loc_samarkand: 'г. Самарканд',
      faq_kicker: 'ЧАСТЫЕ ВОПРОСЫ',
      faq_title: 'Ответы о размерах, доставке и обмене',
      faq1_q: 'Можно ли обменять вещь, если не подошел размер?',
      faq1_a: 'Да, в течение 14 дней после покупки возможен обмен размера или модели.',
      faq2_q: 'Как работает примерка в Ташкенте?',
      faq2_a: 'Курьер может привезти дополнительный размер, чтобы вы выбрали лучший вариант.',
      faq3_q: 'Как сменить язык и тему Light/Dark?',
      faq3_a: 'Используйте кнопки UZ / EN / RU и кнопку темы в верхней панели сайта.',
      news_title: 'Не пропустите новинки и скидки!',
      news_desc: 'Оставьте контакт и получите промокод на 15% на первый заказ.',
      news_btn: 'Получить промокод',
      footer_desc:
        'Бренд яркой и современной одежды в Узбекистане. Комфортные образы на каждый сезон.',
      addr_main: '📍 Ташкент, ул. Ойбек, 24',
      footer_pages: 'Страницы',
      footer_cats: 'Категории',
      footer_hours: 'Режим работы',
      hours_daily: 'Пн – Вс: 10:00 – 22:00',
      hours_online: 'Онлайн-заказы: 24/7',
      hours_exchange: 'Обмен и возврат: 14 дней',
      rights: 'Все права защищены.',
      cart_title: 'Корзина покупок',
      cart_empty: 'Ваша корзина пока пуста.',
      cart_total: 'Итого:',
      checkout_btn: 'Оформить заказ',
      cat_page_title: 'Каталог яркой и комфортной одежды',
      cat_page_desc:
        'Женские, мужские, верхние и уличные модели из натурального хлопка, льна и современных тканей.',
      filter_title: 'Фильтры',
      filter_reset: 'Сбросить',
      filter_cat: 'Категория',
      filter_size: 'Размер',
      filter_max_price: 'Максимальная цена',
      filter_special: 'Подборки',
      filter_discount_only: 'Только со скидкой',
      filter_in_stock: 'В наличии',
      sidebar_look_t: 'Готовые образы',
      sidebar_look_d: 'Посмотрите подобранные сеты и добавьте в корзину.',
      showing_label: 'Показано:',
      items_label: 'моделей',
      sort_label: 'Сортировка:',
      sort_featured: 'По популярности',
      sort_price_asc: 'Цена: по возрастанию',
      sort_price_desc: 'Цена: по убыванию',
      sort_name_asc: 'Название: А – Я',
      no_results_t: 'По выбранным фильтрам ничего не найдено',
      no_results_d: 'Измените параметры фильтрации или сбросьте фильтры.',
      no_results_btn: 'Показать все товары',
      calc_kicker: 'ПОДБОР РАЗМЕРА',
      calc_title: 'Узнайте рекомендуемый размер за 10 секунд',
      calc_desc:
        'Укажите рост и вес, чтобы подобрать подходящий размер Best Clothes.',
      calc_p1: '✓ Учитывает классический и оверсайз крой',
      calc_p2: '✓ Примерка с курьером по Ташкенту',
      calc_p3: '✓ Обмен в течение 14 дней',
      calc_height: 'Рост (см):',
      calc_weight: 'Вес (кг):',
      calc_result_label: 'Рекомендуемый размер:',
      calc_back_btn: 'К каталогу',
      look_page_title: 'Готовые яркие образы и капсулы',
      look_page_desc:
        'Собранные стилистами комплекты. Добавьте весь образ в корзину в один клик.',
      look1_title: 'Sky Denim & Neon Street',
      look1_desc: 'Джинсовая куртка, яркая футболка и широкие джинсы для города.',
      look2_title: 'Coral Blazer & Berry Knit',
      look2_desc: 'Яркие коралловые и ягодные оттенки для встреч и прогулок.',
      look3_title: 'Electric Violet & Active',
      look3_desc: 'Плотный худи, бомбер и спортивный комплект для комфорта.',
      btn_add_look: 'Образ в корзину',
      about_page_title: 'Бренд одежды, объединяющий яркость и комфорт',
      about_page_desc:
        'Best Clothes создан для уверенности, свободы движений и выразительного повседневного стиля.',
      about_badge_sub: 'Образы и модели в коллекции',
      about_kicker: 'НАША ФИЛОСОФИЯ',
      about_h2: 'Повседневная одежда должна вдохновлять и радовать цветом',
      about_p1:
        'Мы формируем коллекции с учетом сезона, комфорта посадки и гармонии ярких цветов.',
      about_p2:
        'Доступны светлая и темная темы оформления и переключение между UZ, EN и RU.',
      metric_1: 'Доля хлопка и льна',
      metric_2: 'Срок обмена размера',
      metric_3: 'Полноценных страниц сайта',
      metric_4: 'Средняя оценка покупателей',
      qc_kicker: 'КОНТРОЛЬ КАЧЕСТВА',
      qc_title: 'Каждая модель проходит 4 этапа проверки',
      qc1_t: 'Плотность и состав ткани',
      qc1_d: 'Проверяем плотность GSM и качество нити для худи, футболок и курток.',
      qc2_t: 'Стойкость окрашивания',
      qc2_d: 'Яркие оттенки проверяются на устойчивость при стирке.',
      qc3_t: 'Проверка швов и фурнитуры',
      qc3_d: 'Осматриваем молнии, пуговицы, манжеты и внутренние швы.',
      qc4_t: 'Отпаривание и упаковка',
      qc4_d: 'Каждое изделие отпаривается и аккуратно упаковывается.',
      contact_page_title: 'Свяжитесь с нами и посетите наши шоурумы',
      contact_page_desc:
        'Вопросы по размеру, примерке или обмену? Стилисты и операторы всегда на связи.',
      branches_kicker: 'НАШИ МАГАЗИНЫ',
      branches_title: 'Адреса Best Clothes в Ташкенте',
      branch_main_tag: 'ФЛАГМАНСКИЙ МАГАЗИН',
      branch_center_tag: 'ЦЕНТРАЛЬНЫЙ ФИЛИАЛ',
      branch_street_tag: 'STREETWEAR HUB',
      branch1_t: 'Флагман на улице Ойбек',
      branch1_a: '📍 Мирабадский район, ул. Ойбек, 24',
      branch1_m: 'Полная коллекция и примерочные',
      branch2_t: 'Студия на Навои / Шайхантахур',
      branch2_a: '📍 Шайхантахурский район, проспект Навои, 38',
      branch2_m: 'Новые женские и мужские капсулы',
      branch3_t: 'Филиал Юнусабад',
      branch3_a: '📍 Юнусабадский район, проспект Амира Темура, 108',
      branch3_m: 'Худи, куртки и спортивная линия',
      label_hours: 'Часы работы:',
      label_phone: 'Телефон:',
      form_kicker: 'БЫСТРАЯ ЗАЯВКА',
      form_title: 'Связаться со стилистом или оператором',
      form_desc:
        'Оставьте имя и телефон — специалист поможет подобрать размер, доставку или образ.',
      direct_call: 'Колл-центр:',
      direct_tg: 'Telegram:',
      field_name: 'Ваше имя',
      field_phone: 'Номер телефона',
      field_topic: 'Тема обращения',
      topic_size: 'Подбор размера',
      topic_fitting: 'Примерка дома',
      topic_exchange: 'Обмен размера',
      field_msg: 'Сообщение',
      btn_send: 'Отправить'
    }
  };

  const STORAGE_KEYS = {
    cart: 'best_clothes_cart_v2',
    wishlist: 'best_clothes_wishlist_v2',
    theme: 'best_clothes_theme_v2',
    lang: 'best_clothes_lang_v2'
  };

  let state = {
    cart: loadJson(STORAGE_KEYS.cart, []),
    wishlist: loadJson(STORAGE_KEYS.wishlist, []),
    theme: loadJson(STORAGE_KEYS.theme, 'light'),
    lang: loadJson(STORAGE_KEYS.lang, 'uz'),
    selectedSize: 'all'
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.uz;
    return dict[key] || I18N.uz[key] || key;
  }

  function formatSom(amount) {
    const num = Number(amount) || 0;
    const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${formatted} so'm`;
  }

  function findItemById(id) {
    return CLOTHES_CATALOG.find((item) => item.id === id) || null;
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  // ========================================================================
  // Light / Dark Mode va 3 Til (UZ / EN / RU)
  // ========================================================================
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', state.theme);
    saveJson(STORAGE_KEYS.theme, state.theme);

    const iconEl = document.getElementById('themeIcon');
    if (iconEl) {
      // Dark rejimda quyosh belgisi (Light ga o'tish uchun), Light rejimda oy belgisi
      iconEl.innerHTML = state.theme === 'dark' ? '&#9728;' : '&#9790;';
    }
  }

  function applyLanguage(lang) {
    state.lang = ['uz', 'en', 'ru'].includes(lang) ? lang : 'uz';
    document.documentElement.setAttribute('lang', state.lang);
    saveJson(STORAGE_KEYS.lang, state.lang);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (el.tagName === 'TITLE') {
        document.title = val;
      } else {
        el.textContent = val;
      }
    });

    const maxPriceDisplay = document.getElementById('maxPriceDisplay');
    const priceRangeInput = document.getElementById('priceRangeInput');
    if (maxPriceDisplay && priceRangeInput) {
      maxPriceDisplay.textContent = formatSom(priceRangeInput.value);
    }

    updateSizeRecommenderLabels();
  }

  function initThemeAndLanguageControls() {
    applyTheme(state.theme);
    applyLanguage(state.lang);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        showToast(nextTheme === 'dark' ? 'Dark Mode' : 'Light Mode');
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosenLang = btn.getAttribute('data-lang');
        applyLanguage(chosenLang);
        showToast(`Language: ${chosenLang.toUpperCase()}`);
      });
    });
  }

  // ========================================================================
  // Header va Mobil Menyu
  // ========================================================================
  function initHeaderAndNav() {
    const header = document.getElementById('siteHeader');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    window.addEventListener(
      'scroll',
      () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 12);
      },
      { passive: true }
    );

    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
      });

      mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mainNav.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // ========================================================================
  // Savatcha va Sevimlilar
  // ========================================================================
  function updateHeaderCounters() {
    const cartCountEl = document.getElementById('cartCount');
    const wishlistCountEl = document.getElementById('wishlistCount');

    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(totalItems);
    if (wishlistCountEl) wishlistCountEl.textContent = String(state.wishlist.length);

    document.querySelectorAll('.wish-toggle').forEach((btn) => {
      const id = btn.getAttribute('data-id');
      const isFav = state.wishlist.includes(id);
      btn.classList.toggle('active', isFav);
      btn.innerHTML = isFav ? '&#9829;' : '&#9825;';
    });
  }

  function addToCart(itemId, chosenSize = null) {
    const item = findItemById(itemId);
    if (!item) return;

    const sizeLabel = chosenSize || item.sizes[1] || item.sizes[0] || 'M';
    const cartKey = `${item.id}_${sizeLabel}`;
    const displayName = `${item.name} (${sizeLabel})`;

    const existing = state.cart.find((entry) => entry.key === cartKey);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key: cartKey,
        id: item.id,
        name: displayName,
        price: item.price,
        image: item.image,
        qty: 1
      });
    }

    saveJson(STORAGE_KEYS.cart, state.cart);
    updateHeaderCounters();
    renderCartDrawer();
    showToast(`${displayName} +1`);
  }

  function changeCartQty(cartKey, delta) {
    const idx = state.cart.findIndex((entry) => entry.key === cartKey);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveJson(STORAGE_KEYS.cart, state.cart);
    updateHeaderCounters();
    renderCartDrawer();
  }

  function toggleWishlist(itemId) {
    const item = findItemById(itemId);
    const pos = state.wishlist.indexOf(itemId);
    if (pos > -1) {
      state.wishlist.splice(pos, 1);
      if (item) showToast(`${item.name} ♥-`);
    } else {
      state.wishlist.push(itemId);
      if (item) showToast(`${item.name} ♥+`);
    }

    saveJson(STORAGE_KEYS.wishlist, state.wishlist);
    updateHeaderCounters();
  }

  function renderCartDrawer() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalAmount');
    if (!container || !totalEl) return;

    if (!state.cart.length) {
      container.innerHTML = `<p class="empty-state-text">${t('cart_empty')}</p>`;
      totalEl.textContent = formatSom(0);
      return;
    }

    let total = 0;
    container.innerHTML = state.cart
      .map((entry) => {
        total += entry.price * entry.qty;
        return `
          <div class="cart-item-row" data-key="${entry.key}">
            <img src="${entry.image}" alt="${entry.name}" />
            <div class="cart-item-info">
              <h4>${entry.name}</h4>
              <span>${formatSom(entry.price)}</span>
            </div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn dec-qty" data-key="${entry.key}">-</button>
              <strong>${entry.qty}</strong>
              <button type="button" class="qty-btn inc-qty" data-key="${entry.key}">+</button>
            </div>
          </div>
        `;
      })
      .join('');

    totalEl.textContent = formatSom(total);

    container.querySelectorAll('.inc-qty').forEach((btn) => {
      btn.addEventListener('click', () => changeCartQty(btn.getAttribute('data-key'), 1));
    });
    container.querySelectorAll('.dec-qty').forEach((btn) => {
      btn.addEventListener('click', () => changeCartQty(btn.getAttribute('data-key'), -1));
    });
  }

  function initCartDrawer() {
    const overlay = document.getElementById('cartDrawerOverlay');
    const openBtn = document.getElementById('openCartDrawerBtn');
    const closeBtn = document.getElementById('closeCartDrawerBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    function openDrawer() {
      renderCartDrawer();
      if (overlay) {
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
      }
    }

    function closeDrawer() {
      if (overlay) {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
      }
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeDrawer();
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (!state.cart.length) {
          showToast(t('cart_empty'));
          return;
        }
        closeDrawer();
        openCheckoutModal();
      });
    }
  }

  // ========================================================================
  // Global Modal
  // ========================================================================
  function openModalWithHtml(html) {
    const backdrop = document.getElementById('globalModalBackdrop');
    const content = document.getElementById('globalModalContent');
    if (!backdrop || !content) return;
    content.innerHTML = html;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const backdrop = document.getElementById('globalModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function initGlobalModal() {
    const backdrop = document.getElementById('globalModalBackdrop');
    const closeBtn = document.getElementById('closeGlobalModalBtn');
    const searchBtn = document.getElementById('openSearchModalBtn');
    const wishBtn = document.getElementById('openWishlistBtn');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        openModalWithHtml(`
          <h3 style="margin-bottom:14px;">Best Clothes Search</h3>
          <input type="search" id="modalSearchInput" placeholder="Kurtka, Blazer, Hoodie, Denim..." style="width:100%;padding:12px 14px;border:1.5px solid var(--border-color);background:var(--bg-page);border-radius:12px;margin-bottom:16px;" autofocus />
          <div id="modalSearchResults" style="display:flex;flex-direction:column;gap:10px;"></div>
        `);

        const input = document.getElementById('modalSearchInput');
        const resultsBox = document.getElementById('modalSearchResults');

        function runSearch(query) {
          const q = query.trim().toLowerCase();
          const matches = CLOTHES_CATALOG.filter(
            (p) =>
              !q ||
              p.name.toLowerCase().includes(q) ||
              p.categoryLabel.toLowerCase().includes(q) ||
              p.specs.toLowerCase().includes(q)
          ).slice(0, 6);

          resultsBox.innerHTML = matches
            .map(
              (m) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px;border:1px solid var(--border-color);border-radius:12px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  <img src="${m.image}" alt="${m.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;" />
                  <div>
                    <strong style="display:block;font-size:0.9rem;">${m.name}</strong>
                    <span style="font-size:0.82rem;color:var(--primary);font-weight:700;">${formatSom(m.price)}</span>
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm modal-add-btn" data-id="${m.id}">${t('btn_add_cart')}</button>
              </div>
            `
            )
            .join('');

          resultsBox.querySelectorAll('.modal-add-btn').forEach((b) => {
            b.addEventListener('click', () => addToCart(b.getAttribute('data-id')));
          });
        }

        runSearch('');
        if (input) input.addEventListener('input', () => runSearch(input.value));
      });
    }

    if (wishBtn) {
      wishBtn.addEventListener('click', () => {
        const favItems = CLOTHES_CATALOG.filter((p) => state.wishlist.includes(p.id));
        if (!favItems.length) {
          openModalWithHtml(`<h3 style="margin-bottom:10px;">♥</h3><p style="color:var(--text-secondary);">${t('cart_empty')}</p>`);
          return;
        }

        openModalWithHtml(`
          <h3 style="margin-bottom:14px;">♥ (${favItems.length})</h3>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${favItems
              .map(
                (p) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid var(--border-color);border-radius:12px;">
                <div>
                  <strong style="display:block;">${p.name}</strong>
                  <span style="color:var(--primary);font-weight:700;font-size:0.86rem;">${formatSom(p.price)}</span>
                </div>
                <button type="button" class="btn btn-primary btn-sm wish-cart-btn" data-id="${p.id}">${t('btn_add_cart')}</button>
              </div>
            `
              )
              .join('')}
          </div>
        `);

        document.querySelectorAll('.wish-cart-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            addToCart(btn.getAttribute('data-id'));
            closeModal();
          });
        });
      });
    }
  }

  function openQuickViewModal(itemId) {
    const item = findItemById(itemId);
    if (!item) return;

    const sizeButtonsHtml = item.sizes
      .map(
        (sz, idx) =>
          `<button type="button" class="spec-chip qv-size-btn ${idx === 1 || (item.sizes.length === 1 && idx === 0) ? 'active' : ''}" data-size="${sz}">${sz}</button>`
      )
      .join('');

    openModalWithHtml(`
      <div style="display:grid;grid-template-columns:1fr;gap:16px;">
        <img src="${item.image}" alt="${item.name}" style="width:100%;height:230px;object-fit:cover;border-radius:14px;" />
        <div>
          <span style="font-size:0.78rem;font-weight:800;color:var(--primary);text-transform:uppercase;">${item.categoryLabel}</span>
          <h3 style="font-size:1.3rem;margin:4px 0 8px;">${item.name}</h3>
          <p style="color:var(--text-secondary);font-size:0.88rem;margin-bottom:12px;">${item.specs}</p>
          <div style="margin-bottom:14px;">
            <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">${t('filter_size')}:</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;" id="qvSizeGroup">${sizeButtonsHtml}</div>
          </div>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px;">${item.material} &bull; ${item.care}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--border-color);">
            <strong style="font-size:1.2rem;">${formatSom(item.price)}</strong>
            <button type="button" class="btn btn-primary" id="qvAddCartBtn">${t('btn_add_cart')}</button>
          </div>
        </div>
      </div>
    `);

    let activeSize = item.sizes[1] || item.sizes[0] || 'M';
    const sizeGroup = document.getElementById('qvSizeGroup');
    if (sizeGroup) {
      sizeGroup.querySelectorAll('.qv-size-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          sizeGroup.querySelectorAll('.qv-size-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeSize = btn.getAttribute('data-size');
        });
      });
    }

    const qvBtn = document.getElementById('qvAddCartBtn');
    if (qvBtn) {
      qvBtn.addEventListener('click', () => {
        addToCart(item.id, activeSize);
        closeModal();
      });
    }
  }

  function openCheckoutModal() {
    const total = state.cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
    openModalWithHtml(`
      <h3 style="margin-bottom:8px;">${t('checkout_btn')}</h3>
      <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px;">${t('cart_total')} <strong style="color:var(--primary);">${formatSom(total)}</strong></p>
      <form id="checkoutOrderForm" style="display:flex;flex-direction:column;gap:12px;">
        <input type="text" required placeholder="${t('field_name')}" style="width:100%;padding:11px 14px;border:1.5px solid var(--border-color);background:var(--bg-page);border-radius:12px;" />
        <input type="tel" required placeholder="${t('field_phone')}" style="width:100%;padding:11px 14px;border:1.5px solid var(--border-color);background:var(--bg-page);border-radius:12px;" />
        <button type="submit" class="btn btn-primary btn-block btn-lg">${t('btn_send')}</button>
      </form>
    `);

    const form = document.getElementById('checkoutOrderForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.cart = [];
        saveJson(STORAGE_KEYS.cart, state.cart);
        updateHeaderCounters();
        renderCartDrawer();
        closeModal();
        showToast('OK ✓');
      });
    }
  }

  function bindCardActionButtons(scope = document) {
    scope.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.getAttribute('data-id')));
    });

    scope.querySelectorAll('.quick-view-btn').forEach((btn) => {
      btn.addEventListener('click', () => openQuickViewModal(btn.getAttribute('data-id')));
    });

    scope.querySelectorAll('.wish-toggle').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.getAttribute('data-id')));
    });

    scope.querySelectorAll('.add-look-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ids = (btn.getAttribute('data-ids') || '').split(',').filter(Boolean);
        ids.forEach((id) => addToCart(id.trim()));
      });
    });
  }

  // ========================================================================
  // Bosh sahifa Tablari, FAQ, Katalog va Kalkulyator
  // ========================================================================
  function initHomeTabs() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('#homeProductsGrid .product-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.getAttribute('data-filter');

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.style.display = filter === 'all' || cat === filter ? '' : 'none';
        });
      });
    });
  }

  function initFaqAccordion() {
    const items = document.querySelectorAll('#faqAccordion .faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach((other) => {
          other.classList.remove('active');
          const b = other.querySelector('.faq-question');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function renderCatalogCards(list) {
    const grid = document.getElementById('catalogProductsGrid');
    const countEl = document.getElementById('visibleProductsCount');
    const noResults = document.getElementById('noResultsBox');
    if (!grid) return;

    if (countEl) countEl.textContent = String(list.length);

    if (!list.length) {
      grid.innerHTML = '';
      if (noResults) noResults.classList.remove('hidden');
      return;
    }

    if (noResults) noResults.classList.add('hidden');

    grid.innerHTML = list
      .map((item) => {
        const badgeHtml = item.discount
          ? '<span class="badge-sale">SALE</span>'
          : '<span class="badge-new">NEW</span>';
        const oldPriceHtml = item.oldPrice ? `<span class="old-price">${formatSom(item.oldPrice)}</span>` : '';

        return `
          <article class="product-card" data-id="${item.id}">
            <div class="product-card-badges">
              ${badgeHtml}
              <button type="button" class="wish-toggle" data-id="${item.id}">&#9825;</button>
            </div>
            <div class="product-img-box">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span class="product-brand">${item.categoryLabel}</span>
                <span class="product-rating">&#9733; ${item.rating}</span>
              </div>
              <h3 class="product-title">${item.name}</h3>
              <p class="product-specs">${item.specs}</p>
              <div class="product-price-row">
                <div>
                  ${oldPriceHtml}
                  <strong class="current-price">${formatSom(item.price)}</strong>
                </div>
                <span class="installment-tag">${item.sizes.join(' / ')}</span>
              </div>
              <div class="product-actions">
                <button type="button" class="btn btn-primary add-to-cart-btn" data-id="${item.id}">${t('btn_add_cart')}</button>
                <button type="button" class="btn btn-outline quick-view-btn" data-id="${item.id}">${t('btn_view')}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    bindCardActionButtons(grid);
    updateHeaderCounters();
  }

  function initCatalogPage() {
    const grid = document.getElementById('catalogProductsGrid');
    if (!grid) return;

    const searchInput = document.getElementById('catalogSearchInput');
    const catCheckboxes = document.querySelectorAll('input[name="category"]');
    const sizeChips = document.querySelectorAll('#sizeFilterGroup .spec-chip');
    const priceRange = document.getElementById('priceRangeInput');
    const maxPriceDisplay = document.getElementById('maxPriceDisplay');
    const onlyDiscountCb = document.getElementById('onlyDiscountCheckbox');
    const sortSelect = document.getElementById('sortSelect');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const clearNoResultsBtn = document.getElementById('clearNoResultsBtn');

    const urlParams = new URLSearchParams(window.location.search);
    const initialCat = urlParams.get('category');
    if (initialCat) {
      catCheckboxes.forEach((cb) => {
        if (cb.value === initialCat) cb.checked = true;
      });
    }

    function applyFiltersAndSort() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const selectedCats = Array.from(catCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);
      const maxPrice = priceRange ? Number(priceRange.value) : 900000;
      const discountOnly = onlyDiscountCb ? onlyDiscountCb.checked : false;

      if (maxPriceDisplay) {
        maxPriceDisplay.textContent = formatSom(maxPrice);
      }

      let filtered = CLOTHES_CATALOG.filter((item) => {
        const matchCat = !selectedCats.length || selectedCats.includes(item.category);
        const matchSize = state.selectedSize === 'all' || item.sizes.includes(state.selectedSize);
        const matchPrice = item.price <= maxPrice;
        const matchDiscount = !discountOnly || item.discount;
        const matchQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.specs.toLowerCase().includes(q);

        return matchCat && matchSize && matchPrice && matchDiscount && matchQuery;
      });

      const sortBy = sortSelect ? sortSelect.value : 'featured';
      if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
      else if (sortBy === 'name-asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

      renderCatalogCards(filtered);
    }

    function resetAllFilters() {
      if (searchInput) searchInput.value = '';
      catCheckboxes.forEach((cb) => (cb.checked = false));
      state.selectedSize = 'all';
      sizeChips.forEach((chip) => chip.classList.toggle('active', chip.getAttribute('data-size') === 'all'));
      if (priceRange) priceRange.value = '900000';
      if (onlyDiscountCb) onlyDiscountCb.checked = false;
      if (sortSelect) sortSelect.value = 'featured';
      applyFiltersAndSort();
    }

    if (searchInput) searchInput.addEventListener('input', applyFiltersAndSort);
    catCheckboxes.forEach((cb) => cb.addEventListener('change', applyFiltersAndSort));
    sizeChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        sizeChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedSize = chip.getAttribute('data-size');
        applyFiltersAndSort();
      });
    });
    if (priceRange) priceRange.addEventListener('input', applyFiltersAndSort);
    if (onlyDiscountCb) onlyDiscountCb.addEventListener('change', applyFiltersAndSort);
    if (sortSelect) sortSelect.addEventListener('change', applyFiltersAndSort);
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (clearNoResultsBtn) clearNoResultsBtn.addEventListener('click', resetAllFilters);

    applyFiltersAndSort();
  }

  function updateSizeRecommenderLabels() {
    const heightInput = document.getElementById('heightRangeInput');
    const weightInput = document.getElementById('weightRangeInput');
    const heightText = document.getElementById('heightDisplayText');
    const weightText = document.getElementById('weightDisplayText');
    const resultEl = document.getElementById('recommendedSizeResult');
    if (!heightInput || !weightInput || !resultEl) return;

    const h = Number(heightInput.value) || 172;
    const w = Number(weightInput.value) || 70;

    if (heightText) heightText.textContent = `${h} cm`;
    if (weightText) weightText.textContent = `${w} kg`;

    let baseSize = 'M';
    if (w < 54 && h < 166) baseSize = 'XS';
    else if (w < 64 && h < 172) baseSize = 'S';
    else if (w < 78) baseSize = 'M';
    else if (w < 92) baseSize = 'L';
    else baseSize = 'XL';

    resultEl.textContent = baseSize;
  }

  function initSizeRecommender() {
    const heightInput = document.getElementById('heightRangeInput');
    const weightInput = document.getElementById('weightRangeInput');
    if (!heightInput || !weightInput) return;

    heightInput.addEventListener('input', updateSizeRecommenderLabels);
    weightInput.addEventListener('input', updateSizeRecommenderLabels);
    updateSizeRecommenderLabels();
  }

  function initForms() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('BEST15 ✓');
        newsletterForm.reset();
      });
    }

    const contactForm = document.getElementById('contactPageForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('OK ✓');
        contactForm.reset();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndNav();
    initCartDrawer();
    initGlobalModal();
    bindCardActionButtons(document);
    updateHeaderCounters();
    renderCartDrawer();
    initHomeTabs();
    initFaqAccordion();
    initCatalogPage();
    initSizeRecommender();
    initForms();
    initThemeAndLanguageControls();
  });
})();