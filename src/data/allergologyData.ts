export type AllergenCategory =
  | 'Barchasi'
  | 'Nafas yo‘llari'
  | 'Oziq-ovqat'
  | 'Teri'
  | 'Dori va hasharot'
  | 'Diagnostika';

export type AllergenSeason =
  | 'Barcha mavsumlar'
  | 'Bahor'
  | 'Yoz'
  | 'Kuz'
  | 'Yil bo‘yi';

export type SeverityLevel = 'Yuqori' | 'O‘rta' | 'Nazorat';

export interface AllergologyItem {
  id: string;
  title: string;
  latinName: string;
  category: Exclude<AllergenCategory, 'Barchasi'>;
  season: Exclude<AllergenSeason, 'Barcha mavsumlar'>;
  severity: SeverityLevel;
  igeMarker: string;
  shortDesc: string;
  symptoms: string[];
  triggers: string[];
  diagnosisMethod: string;
  treatment: string;
  prevention: string;
}

export interface MonthlyPollenData {
  month: string;
  shortMonth: string;
  trees: number;
  grasses: number;
  weeds: number;
  indoor: number;
  dominantNote: string;
  riskLabel: 'Past' | 'O‘rta' | 'Yuqori' | 'Juda yuqori';
}

export interface DiagnosticCapability {
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  accuracy: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

export interface SpecialistProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  degree: string;
  focus: string[];
  languages: string;
  schedule: string;
  image: string;
}

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_allergology_clinic_1796048778493.jpg';
export const LAB_IMAGE_PATH =
  '/src/assets/images/diagnostic_lab_alex_1796048780051.jpg';
export const BOTANICAL_IMAGE_PATH =
  '/src/assets/images/botanical_pollen_macro_1796048778135.jpg';

export const ALLERGOLOGY_ITEMS: AllergologyItem[] = [
  {
    id: 'pollinoz-daraxt',
    title: 'Bahorgi pollinoz (Daraxt changi)',
    latinName: 'Pollinosis · Betula / Platanus',
    category: 'Nafas yo‘llari',
    season: 'Bahor',
    severity: 'Yuqori',
    igeMarker: 'Bet v 1 · Pla a 1',
    shortDesc:
      'Qayin, chinor, tol va yong‘oq daraxtlarining bahorgi gullash davrida havodagi chang donachalari keltirib chiqaradigan mavsumiy rinit va kon’yunktivit.',
    symptoms: [
      'Ketma-ket aksirish xurujlari',
      'Ko‘z qichishi va yoshlanishi',
      'Burundan suvdek ajralma kelishi',
      'Tomoq va tanglay qichishi',
    ],
    triggers: ['Chinor changi', 'Qayin gullashi', 'Quruq shamolli ob-havo'],
    diagnosisMethod:
      'ALEX2 molekulyar allergen paneli va mavsumdan tashqari teri prik-testi',
    treatment:
      'Mavsumoldi ASIT (sublingual yoki in’eksion immunoterapiya), ikkinchi avlod antigistaminlar va nazal kortikosteroid spreylar.',
    prevention:
      'Ertalabki soatlarda derazalarni yopiq tutish, ko‘chadan qaytgach burunni izotonik eritma bilan chayish va HEPA havo tozalagichdan foydalanish.',
  },
  {
    id: 'ambroziya-shuvoq',
    title: 'Kuzgi pollinoz (Shuvoq va ambroziya)',
    latinName: 'Artemisia · Ambrosia artemisiifolia',
    category: 'Nafas yo‘llari',
    season: 'Kuz',
    severity: 'Yuqori',
    igeMarker: 'Art v 1 · Amb a 1',
    shortDesc:
      'Iyul oxiridan oktyabrgacha davom etadigan begona o‘tlar changiga nisbatan kuchli respirator reaksiya va bronxial giperreaktivlik.',
    symptoms: [
      'Burun bitishi va hid bilish pasayishi',
      'Quruq tungi yo‘tal',
      'Nafas chiqarishda xirillash',
      'Umumiy holsizlik va bosh og‘rig‘i',
    ],
    triggers: ['Shuvoq changi', 'Ambroziya', 'Sho‘ra o‘simliklari'],
    diagnosisMethod:
      'Spetsifik IgE qon tahlili, komponentli diagnostika (Art v 1 / Amb a 1) va spirometriya',
    treatment:
      'Kuzgi mavsum boshlanishidan 3 oy oldin ASIT kursi, bronxodilatatorlar va yallig‘lanishga qarshi nazal terapiya.',
    prevention:
      'Yoz oxirida shahar tashqarisidagi ochiq dalalarga chiqishni cheklash, kiyimlarni ochiq havoda quritmaslik.',
  },
  {
    id: 'uy-changi-kanasi',
    title: 'Uy changi kanasi allergiyasi',
    latinName: 'Dermatophagoides pteronyssinus',
    category: 'Nafas yo‘llari',
    season: 'Yil bo‘yi',
    severity: 'O‘rta',
    igeMarker: 'Der p 1 · Der p 2 · Der p 23',
    shortDesc:
      'Yil davomida, ayniqsa isitish mavsumida kuchayadigan yostiq, matras va gilamlardagi mikroskopik kanalarga nisbatan sezgirlik.',
    symptoms: [
      'Ertalab uyg‘onganda burun bitishi',
      'Yil bo‘yi to‘xtamaydigan tumov',
      'Tungi yo‘tal va tomoq qirilishi',
      'Bosh va peshona sohasida og‘irlik',
    ],
    triggers: ['Matras va gilam changi', 'Namlik 55% dan yuqori bo‘lishi', 'Eski kitob javonlari'],
    diagnosisMethod:
      'Der p 1 va Der p 23 molekulyar antitanachalar tahlili hamda teri prik-testi',
    treatment:
      'Kana allergenlariga qarshi standartlashtirilgan ASIT tabletkalari va gipoallergen uy muhiti protokoli.',
    prevention:
      'Choyshablarni haftada bir marta 60°C haroratda yuvish, maxsus allergen o‘tkazmaydigan g‘iloflardan foydalanish.',
  },
  {
    id: 'bronxial-astma',
    title: 'Allergik bronxial astma',
    latinName: 'Asthma bronchiale allergicum',
    category: 'Nafas yo‘llari',
    season: 'Yil bo‘yi',
    severity: 'Yuqori',
    igeMarker: 'Umumiy IgE · FeNO · Eozinofil',
    shortDesc:
      'Nafas yo‘llarining surunkali allergik yallig‘lanishi natijasida bronxlar torayishi va nafas qisishi xurujlari bilan kechadigan holat.',
    symptoms: [
      'Nafas qisishi va ko‘krakda siqilish',
      'Hushtaksimon nafas chiqarish',
      'Jismoniy yuklamada yo‘tal',
      'Tunda nafas yetishmovchiligi sabab uyg‘onish',
    ],
    triggers: ['O‘simlik changi', 'Hayvon yungi', 'Sovuq havo va tutun'],
    diagnosisMethod:
      'Bronxolizis sinamasi bilan spirometriya, nafas chiqarishdagi azot oksidi (FeNO) o‘lchovi',
    treatment:
      'GINA xalqaro protokoli asosida ingalyatsion bazis terapiya, biologik monoklonal preparatlar va ASIT.',
    prevention:
      'Shaxsiy astma nazorat rejasiga amal qilish, pikfloumetr bilan nafas tezligini kuzatish.',
  },
  {
    id: 'boshoqli-otlar',
    title: 'Yozgi boshoqli o‘tlar allergiyasi',
    latinName: 'Phleum pratense · Poaceae',
    category: 'Nafas yo‘llari',
    season: 'Yoz',
    severity: 'O‘rta',
    igeMarker: 'Phl p 1 · Phl p 5',
    shortDesc:
      'May-iyul oylarida maysazorlar va boshoqli o‘simliklar gullashi davrida yuzaga keladigan yozgi rinokon’yunktivit.',
    symptoms: [
      'Ko‘z qovoqlari shishishi va qizarishi',
      'Tez-tez aksirish',
      'Burun qichishi',
      'Ochiq havoda charchoq kuchayishi',
    ],
    triggers: ['Maysa o‘rish vaqti', 'Timofeevka va raygras', 'Bog‘ va parklar'],
    diagnosisMethod:
      'Phl p 1 / Phl p 5 komponentli IgE testi va teri prik-sinamasi',
    treatment:
      'Simptomatik antigistamin terapiya va 3 yillik bosqichma-bosqich ASIT kursi.',
    prevention:
      'Quyoshdan himoyalovchi keng ko‘zoynak taqish, maysa o‘rilgan hududlardan uzoqroq yurish.',
  },
  {
    id: 'sigir-suti-oqsili',
    title: 'Sigir suti oqsiliga allergiya',
    latinName: 'Allergia ad proteina lactis · Bos d',
    category: 'Oziq-ovqat',
    season: 'Yil bo‘yi',
    severity: 'Yuqori',
    igeMarker: 'Bos d 4 · Bos d 5 · Bos d 8 (Kazein)',
    shortDesc:
      'Sut tarkibidagi kazein va zardob oqsillariga immunitet tizimining IgE-vositachi javobi (laktoza yetishmovchiligidan farq qiladi).',
    symptoms: [
      'Lab va og‘iz atrofida qizarish yoki shish',
      'Eshakemi (urtikariya) toshmalari',
      'Qorin og‘rig‘i va ich ketishi',
      'Bolalarda atopik dermatit kuchayishi',
    ],
    triggers: ['Yangi sut va qaymoq', 'Pishloq va sariyog‘', 'Sut qo‘shilgan pishiriqlar'],
    diagnosisMethod:
      'Kazein (Bos d 8) issiqlikka chidamlilik testi — pishirilgan sutni iste’mol qilish imkonini aniqlaydi',
    treatment:
      'Parhezshunos bilan birga shaxsiy eliminatsion ratsion, aminokislotali yoki chuqur gidrolizlangan aralashmalar.',
    prevention:
      'Mahsulot yorliqlarida yashirin sut oqsillarini (kazeinat, zardob) tekshirish.',
  },
  {
    id: 'yongoq-yeryongoq',
    title: 'Yong‘oq va yeryong‘oq allergiyasi',
    latinName: 'Arachis hypogaea · Juglans regia',
    category: 'Oziq-ovqat',
    season: 'Yil bo‘yi',
    severity: 'Yuqori',
    igeMarker: 'Ara h 2 · Jug r 1',
    shortDesc:
      'Kichik miqdorda ham tizimli reaksiya chaqira oladigan yuqori xavfli oziq-ovqat allergeni; o‘zaro kesishma reaksiyalarga boy.',
    symptoms: [
      'Tomoq qichishi va ovoz bo‘g‘ilishi',
      'Tarqalgan eshakemi toshmalari',
      'Ko‘ngil aynishi va qusish',
      'Qon bosimi tushishi (og‘ir holatda)',
    ],
    triggers: ['Yeryong‘oq pastasi', 'Grek yong‘og‘i va bodom', 'Shokolad va desertlar'],
    diagnosisMethod:
      'Ara h 2 va Ara h 8 molekulyar differensial tahlili (haqiqiy allergiya vs pollinoz bilan kesishma)',
    treatment:
      'Qat’iy eliminatsion parhez, shoshilinch holatlar uchun epinefrin (adrenalin) avto-injektori rejasi.',
    prevention:
      'Restoranlarda taom tarkibini oldindan so‘rash, oshxonada alohida idishlardan foydalanish.',
  },
  {
    id: 'tuxum-dengiz',
    title: 'Tuxum va dengiz mahsulotlari allergiyasi',
    latinName: 'Gal d 1 · Pen m 1 (Tropomiozin)',
    category: 'Oziq-ovqat',
    season: 'Yil bo‘yi',
    severity: 'O‘rta',
    igeMarker: 'Gal d 1 (Ovomukoid) · Pen m 1',
    shortDesc:
      'Tovuq tuxumi oqi yoki qisqichbaqasimon dengiz mahsulotlaridagi termostabil oqsillarga nisbatan immun javob.',
    symptoms: [
      'Teri qichishi va qizarish',
      'Oshqozon-ichak sanchig‘i',
      'Burun oqishi',
      'Dermatit o‘choqlarining zo‘rayishi',
    ],
    triggers: ['Xom yoki chala pishgan tuxum', 'Krevetka va krab', 'Mayonez va souslar'],
    diagnosisMethod:
      'Ovomukoid (Gal d 1) va tropomiozin molekulyar IgE profili',
    treatment:
      'Individual parhez korreksiyasi va bolalarda vaqt o‘tishi bilan tolerantlikni baholash testi.',
    prevention:
      'Tuxumni to‘liq pishirilgan shaklda sinab ko‘rish faqat shifokor nazoratida amalga oshiriladi.',
  },
  {
    id: 'atopik-dermatit',
    title: 'Atopik dermatit (Ekzema)',
    latinName: 'Dermatitis atopica',
    category: 'Teri',
    season: 'Yil bo‘yi',
    severity: 'O‘rta',
    igeMarker: 'Filaggrin profili · Umumiy IgE',
    shortDesc:
      'Teri himoya to‘sig‘ining buzilishi va allergik yallig‘lanish natijasida terining quruqlashishi, qichishi va qizarishi.',
    symptoms: [
      'Kuchli teri qichishi (ayniqsa tunda)',
      'Tirsak va tizza bukimlarida qizarish',
      'Terining po‘st tashlashi va yorilishi',
      'Toshmalarning namlanishi',
    ],
    triggers: ['Quruq qishki havo', 'Sintetik kiyimlar', 'Stress va qattiq sovunlar'],
    diagnosisMethod:
      'Klinik SCORAD baholash shkalasi, patch-test va oziq-ovqat/aeroallergen skriningi',
    treatment:
      'Kundalik emoliyent terapiya, topikal kalsinevrin ingibitorlari va og‘ir shakllarda zamonaviy biologik dori vositalari.',
    prevention:
      'Iliq dushdan so‘ng 3 daqiqa ichida namlantiruvchi krem (emoliyent) surtish, paxtali kiyim kiyish.',
  },
  {
    id: 'eshakemi-kvinke',
    title: 'O‘tkir va surunkali eshakemi (Urtikariya)',
    latinName: 'Urticaria · Angioedema',
    category: 'Teri',
    season: 'Yil bo‘yi',
    severity: 'Yuqori',
    igeMarker: 'Histamin · Triptaza · Anti-FcεRI',
    shortDesc:
      'Terida qichitqi o‘t chaqqanga o‘xshash shishgan qizil pufakchalar va teri osti shishi (Kvinke shishi) paydo bo‘lishi.',
    symptoms: [
      'To‘satdan paydo bo‘ladigan qichishuvchi qavariqlar',
      'Lab, qovoq yoki qo‘l shishishi',
      'Toshmalarning 24 soat ichida joy o‘zgartirishi',
      'Terida achishish hissi',
    ],
    triggers: ['Dori vositalari', 'Sovuq yoki quyosh nuri', 'Oziq-ovqat qo‘shimchalari'],
    diagnosisMethod:
      'UAS7 faollik kundaligi, sovuq/bosim fizik testlari, autoimmun va infeksion markerlar',
    treatment:
      'Yuqori dozali zamonaviy antigistaminlar va surunkali shaklida Omalizumab (anti-IgE) biologik terapiyasi.',
    prevention:
      'Qo‘zg‘atuvchi omillarni aniqlab, allergolog nazoratida kundalik yuritish.',
  },
  {
    id: 'kontakt-dermatit',
    title: 'Allergik kontakt dermatit',
    latinName: 'Dermatitis contacta allergica',
    category: 'Teri',
    season: 'Yil bo‘yi',
    severity: 'Nazorat',
    igeMarker: 'IV-tip hujayraviy reaksiya · Patch',
    shortDesc:
      'Teri bilan bevosita aloqada bo‘lgan nikel, parfyumeriya, kosmetika konservantlari yoki lateksga kechikkan allergik javob.',
    symptoms: [
      'Aloqa joyida aniq chegarali qizarish',
      'Mayda pufakchalar va qichishish',
      'Terining qalinlashishi',
      'Reaksiyaning 24–72 soatda rivojlanishi',
    ],
    triggers: ['Nikel taqinchoqlar', 'Paraben va atirlar', 'Soch bo‘yog‘i (PPD)'],
    diagnosisMethod:
      '48–72 soatlik Yevropa standart seriyali Patch-test (aplikatsion sinama)',
    treatment:
      'Kontakt allergenini to‘liq bartaraf etish va mahalliy tiklovchi yallig‘lanishga qarshi malhamlar.',
    prevention:
      'Atirsiz gipoallergen kosmetika va nikel tarkibsiz aksessuarlardan foydalanish.',
  },
  {
    id: 'dori-allergiyasi',
    title: 'Dori vositalariga allergiya',
    latinName: 'Allergia medicamentosa · Beta-laktam',
    category: 'Dori va hasharot',
    season: 'Yil bo‘yi',
    severity: 'Yuqori',
    igeMarker: 'Penitsillin G/V · IgE · BAT testi',
    shortDesc:
      'Antibiotiklar (penitsillinlar), og‘riq qoldiruvchilar (NSAID) yoki mahalliy anestetiklarga nisbatan yuzaga keladigan xavfli reaksiya.',
    symptoms: [
      'Dori qabulidan keyin tez toshma toshishi',
      'Nafas olish qiyinlashishi',
      'Yuz va bo‘yin qizarishi',
      'Bosh aylanishi va holsizlik',
    ],
    triggers: ['Amoksisillin va sefalosporinlar', 'Ibuprofen/Aspirin', 'Stomatologik anestetiklar'],
    diagnosisMethod:
      'Xavfsiz sharoitda bazofil aktivatsiya testi (BAT), teri testlari va nazorat ostidagi provokatsion sinama',
    treatment:
      'Reaksiya bergan guruhdagi dorilarni almashtiruvchi xavfsiz muqobil preparatlar pasportini tuzish.',
    prevention:
      'Shaxsiy "Allergik pasport" olib yurish va o‘zboshimchalik bilan antibiotik qabul qilmaslik.',
  },
  {
    id: 'hasharot-zahari',
    title: 'Ari va asalari zahari allergiyasi',
    latinName: 'Apis mellifera · Vespula',
    category: 'Dori va hasharot',
    season: 'Yoz',
    severity: 'Yuqori',
    igeMarker: 'Api m 1 · Ves v 5',
    shortDesc:
      'Hasharot chaqishidan keyin oddiy shishdan tashqari butun tanaga tarqaluvchi anafilaktik reaksiya xavfi.',
    symptoms: [
      'Chaqilgan joydan tashqari butun tanada shish',
      'Tomoqda siqilish va yutish qiyinlashishi',
      'Keskin darmonsizlik va hushdan ketish',
      'Yurak urishining tezlashishi',
    ],
    triggers: ['Ochiq havoda shirin ichimliklar', 'Yalangoyoq maysada yurish', 'Yorqin rangli kiyimlar'],
    diagnosisMethod:
      'Api m 1 va Ves v 5 rekombinant allergenlar bo‘yicha aniq differensial qon tahlili',
    treatment:
      'Shoshilinch adrenalin avto-injektori ta’minoti va hasharot zahariga qarshi yuqori samarali ASIT.',
    prevention:
      'Tabiat qo‘ynida yopiq poyabzal kiyish va kuchli hidli atir sepilmaslik.',
  },
  {
    id: 'hayvon-epidermisi',
    title: 'Mushuk va it juniga allergiya',
    latinName: 'Felis domesticus · Canis familiaris',
    category: 'Nafas yo‘llari',
    season: 'Yil bo‘yi',
    severity: 'O‘rta',
    igeMarker: 'Fel d 1 · Can f 1 · Can f 5',
    shortDesc:
      'Uy hayvonlarining juniga emas, balki ularning so‘lagi, teri qazg‘og‘i va bezlaridagi mikroskopik oqsillarga allergiya.',
    symptoms: [
      'Hayvon bor xonada ko‘z qichishi',
      'Tez-tez aksirish va burun oqishi',
      'Teri tegishi joyida qizarish',
      'Nafas qisishi xurujlari',
    ],
    triggers: ['Mushuk so‘lagi va terisi (Fel d 1)', 'Kiyimda tashiladigan allergenlar', 'Gilam va yumshoq mebel'],
    diagnosisMethod:
      'Fel d 1 va Can f 5 komponentli tahlili (ayrim bemorlar faqat urg‘ochi itlarga tolerant bo‘lishi mumkin)',
    treatment:
      'ASIT immunoterapiya va simptomatik nazorat vositalari.',
    prevention:
      'Yotoqxonaga hayvonlarni kiritmaslik, HEPA filtrli changyutgich va havo tozalagich ishlatish.',
  },
  {
    id: 'alex2-diagnostika',
    title: 'ALEX2 Molekulyar Allergochip (295 allergen)',
    latinName: 'Allergy Explorer · Nano-bead Multiplex',
    category: 'Diagnostika',
    season: 'Yil bo‘yi',
    severity: 'Nazorat',
    igeMarker: '117 ekstrakt + 178 molekula',
    shortDesc:
      'Bir tomchi qon orqali bir vaqtning o‘zida 295 ta allergen komponentiga sezgirlikni aniqlovchi eng zamonaviy Yevropa standarti.',
    symptoms: [
      'Sababi noma’lum surunkali toshmalar',
      'Bir nechta mahsulot va changga shubha',
      'Oldingi testlar noaniq chiqqan holatlar',
      'ASIT terapiyasini aniq rejalashtirish zarurati',
    ],
    triggers: ['Har qanday yoshdagi bemorlar', 'Antigistamin dorilar natijaga ta’sir qilmaydi'],
    diagnosisMethod:
      'CCD ingibitorli multiplex immunoferment analiz — soxta musbat natijalarni istisno qiladi',
    treatment:
      'Natija asosida haqiqiy birlamchi allergen va kesishma reaksiyalar ajratilib, aniq davolash xaritasi tuziladi.',
    prevention:
      'Keraksiz qattiq parhezlardan qochish va faqat xavfli molekulalarni cheklash imkonini beradi.',
  },
  {
    id: 'asit-terapiya',
    title: 'ASIT — Allergen-spetsifik immunoterapiya',
    latinName: 'Allergen Immunotherapy · SLIT / SCIT',
    category: 'Diagnostika',
    season: 'Yil bo‘yi',
    severity: 'Nazorat',
    igeMarker: 'IgG4 himoya antitanachalari o‘sishi',
    shortDesc:
      'Allergiyaning faqat belgilarini emas, balki uning tub sababini davolovchi, immunitetni allergenga o‘rgatuvchi yagona usul.',
    symptoms: [
      'Doimiy dori ichishdan charchagan bemorlar',
      'Rinitning astmaga o‘tishini to‘xtatish',
      'Mavsumiy pollinozning og‘ir kechishi',
      'Uy changi kanasiga kuchli sezgirlik',
    ],
    triggers: ['5 yoshdan katta bolalar va kattalar', 'Molekulyar darajada tasdiqlangan allergiya'],
    diagnosisMethod:
      'Asosiy (major) allergen komponentlari tasdiqlangach individual doza hisoblanadi',
    treatment:
      'Til osti tomchi/tabletkalari (SLIT) yoki mikro-in’eksiyalar (SCIT) shaklida 3 yil davomida uzoq muddatli remissiya.',
    prevention:
      'Yangi turdagi allergenlarga sezgirlik paydo bo‘lishi xavfini 70% gacha kamaytiradi.',
  },
];

export const MONTHLY_POLLEN_DATA: MonthlyPollenData[] = [
  {
    month: 'Yanvar',
    shortMonth: 'Yan',
    trees: 5,
    grasses: 0,
    weeds: 0,
    indoor: 78,
    dominantNote: 'Isitish mavsumi sabab uy changi kanasi faol',
    riskLabel: 'Past',
  },
  {
    month: 'Fevral',
    shortMonth: 'Fev',
    trees: 18,
    grasses: 0,
    weeds: 0,
    indoor: 74,
    dominantNote: 'Ilk bodom va yong‘oq kurtaklari uyg‘onishi',
    riskLabel: 'Past',
  },
  {
    month: 'Mart',
    shortMonth: 'Mar',
    trees: 76,
    grasses: 12,
    weeds: 0,
    indoor: 55,
    dominantNote: 'Qayin, chinor va tol changi keskin ko‘tariladi',
    riskLabel: 'Yuqori',
  },
  {
    month: 'Aprel',
    shortMonth: 'Apr',
    trees: 94,
    grasses: 34,
    weeds: 8,
    indoor: 42,
    dominantNote: 'Bahorgi daraxt pollinozining eng yuqori cho‘qqisi',
    riskLabel: 'Juda yuqori',
  },
  {
    month: 'May',
    shortMonth: 'May',
    trees: 62,
    grasses: 82,
    weeds: 22,
    indoor: 35,
    dominantNote: 'Boshoqli o‘tlar va terak momig‘i mavsumi',
    riskLabel: 'Juda yuqori',
  },
  {
    month: 'Iyun',
    shortMonth: 'Iyn',
    trees: 24,
    grasses: 88,
    weeds: 48,
    indoor: 30,
    dominantNote: 'Maysazor o‘tlari va yozgi dala gullari faolligi',
    riskLabel: 'Yuqori',
  },
  {
    month: 'Iyul',
    shortMonth: 'Iyl',
    trees: 8,
    grasses: 52,
    weeds: 74,
    indoor: 28,
    dominantNote: 'Shuvoq va sho‘ra o‘simliklari changlanishi boshlanadi',
    riskLabel: 'Yuqori',
  },
  {
    month: 'Avgust',
    shortMonth: 'Avg',
    trees: 4,
    grasses: 28,
    weeds: 96,
    indoor: 32,
    dominantNote: 'Ambroziya va shuvoq changining maksimal darajasi',
    riskLabel: 'Juda yuqori',
  },
  {
    month: 'Sentabr',
    shortMonth: 'Sen',
    trees: 4,
    grasses: 18,
    weeds: 84,
    indoor: 46,
    dominantNote: 'Kuzgi begona o‘tlar va mog‘or sporalari',
    riskLabel: 'Yuqori',
  },
  {
    month: 'Oktyabr',
    shortMonth: 'Okt',
    trees: 2,
    grasses: 6,
    weeds: 36,
    indoor: 62,
    dominantNote: 'Namlik ortishi bilan tashqi mog‘or va uy changi',
    riskLabel: 'O‘rta',
  },
  {
    month: 'Noyabr',
    shortMonth: 'Noy',
    trees: 0,
    grasses: 0,
    weeds: 8,
    indoor: 72,
    dominantNote: 'Yopiq xonalarda chang kanasi yuklamasi ortadi',
    riskLabel: 'O‘rta',
  },
  {
    month: 'Dekabr',
    shortMonth: 'Dek',
    trees: 0,
    grasses: 0,
    weeds: 0,
    indoor: 80,
    dominantNote: 'Tashqi chang yo‘q, maishiy allergenlar ustunlik qiladi',
    riskLabel: 'Past',
  },
];

export const DIAGNOSTIC_CAPABILITIES: DiagnosticCapability[] = [
  {
    index: '01.',
    title: 'ALEX2 Molekulyar Allergochip',
    subtitle: '295 ta allergen bir tahlilda',
    duration: '24 soat ichida natija',
    accuracy: '99.4% aniqlik',
    description:
      'Bitta venoz qon namunasidan 117 ta ekstrakt va 178 ta molekulyar oqsil komponentini aniqlaydi. Haqiqiy allergiyani kesishma reaksiyalardan ajratadi va antigistamin dorilarni to‘xtatishni talab qilmaydi.',
    highlights: [
      'CCD blokatori bilan soxta natijalarsiz',
      'Chaqaloqlardan kattalargacha xavfsiz',
      'ASIT uchun aniq molekulyar xarita',
    ],
    image: LAB_IMAGE_PATH,
    imageAlt: 'AllergoMed molekulyar immunologiya laboratoriyasi',
  },
  {
    index: '02.',
    title: 'ASIT — Tubdan Davolash',
    subtitle: 'Allergen-spetsifik immunoterapiya',
    duration: '3 yillik barqaror kurs',
    accuracy: '94.2% remissiya',
    description:
      'Allergiya belgilarini vaqtincha bosish o‘rniga immunitetni mikro-dozalar orqali qayta tarbiyalaydi. Mavsumiy pollinozning bronxial astmaga aylanishining oldini oladi.',
    highlights: [
      'Til osti tomchilari (uy sharoitida qulay)',
      'Dori-darmonga qaramlikni kamaytiradi',
      'Xalqaro EAACI protokoli bo‘yicha nazorat',
    ],
    image: BOTANICAL_IMAGE_PATH,
    imageAlt: 'Bahorgi daraxt va o‘tlar changlanishi manzarasi',
  },
  {
    index: '03.',
    title: 'Raqamli Spirometriya va FeNO',
    subtitle: 'Nafas yo‘llari funksional auditi',
    duration: '15 daqiqalik tekshiruv',
    accuracy: 'ERS/ATS standarti',
    description:
      'O‘pka hajmi, bronxlar o‘tkazuvchanligi va nafas chiqarishdagi azot oksidi (FeNO) darajasini o‘lchab, yashirin bronxial yallig‘lanishni erta bosqichda aniqlaydi.',
    highlights: [
      'Bronxolizis sinamasi bilan birga',
      'Bolalar uchun o‘yin rejimli interfeys',
      'Astma davosini aniq dozalash',
    ],
  },
  {
    index: '04.',
    title: 'Ekspress Prick va Patch Testlar',
    subtitle: '20 daqiqada tezkor teri diagnostikasi',
    duration: '20 daqiqa / 48 soat',
    accuracy: 'Standart Yevropa panellari',
    description:
      'Bilak terisiga og‘riqsiz mikro-tomchi qo‘yish orqali aeroallergenlar va oziq-ovqatga tezkor reaksiya tekshiriladi. Kontakt dermatitlar uchun 48 soatlik patch-panellar qo‘llaniladi.',
    highlights: [
      'Qon olishsiz tezkor natija',
      '30+ standart aero va oziq panellari',
      'Kosmetika va metallarga patch-sinama',
    ],
  },
];

export const SPECIALISTS: SpecialistProfile[] = [
  {
    id: 'alima-nabiyeva',
    name: 'Dr. Alima Nabiyeva',
    role: 'Bosh allergolog-immunolog, tibbiyot fanlari nomzodi',
    experience: '14 yillik klinik tajriba',
    degree: 'EAACI xalqaro a’zosi',
    focus: ['Molekulyar allergodiagnostika', 'ASIT immunoterapiya', 'Surunkali eshakemi'],
    languages: 'O‘zbek · Rus · Ingliz',
    schedule: 'Du – Sha, 09:00 – 17:00',
    image: '/src/assets/images/doctor_specialist_one_1796048780624.jpg',
  },
  {
    id: 'akmal-kadyrov',
    name: 'Dr. Akmal Qodirov',
    role: 'Bolalar allergologi va pulmonolog',
    experience: '16 yillik klinik tajriba',
    degree: 'Oliy toifali shifokor',
    focus: ['Bolalar bronxial astmasi', 'Atopik dermatit', 'Oziq-ovqat allergiyasi'],
    languages: 'O‘zbek · Rus',
    schedule: 'Du – Jum, 08:30 – 16:30',
    image: '/src/assets/images/doctor_specialist_two_1796048780477.jpg',
  },
  {
    id: 'aribova-noila',
    name: 'Aribova Noila',
    role: 'Allergolog-immunolog shifokor',
    experience: '8 yillik klinik tajriba',
    degree: 'Klinik allergologiya mutaxassisi',
    focus: ['Respirator allergiyalar', 'Teri prik-testlari', 'Mavsumiy pollinoz nazorati'],
    languages: 'O‘zbek · Rus',
    schedule: 'Du – Sha, 09:00 – 17:30',
    image: '/assets/aistudio/image_354d99d7.png',
  },
];

export const SYMPTOM_MATCHER_OPTIONS = [
  {
    id: 'aksirish',
    label: 'Tez-tez aksirish va burun oqishi',
    relatedIds: ['pollinoz-daraxt', 'ambroziya-shuvoq', 'uy-changi-kanasi', 'boshoqli-otlar'],
  },
  {
    id: 'koz',
    label: 'Ko‘z qichishi va yoshlanishi',
    relatedIds: ['pollinoz-daraxt', 'boshoqli-otlar', 'hayvon-epidermisi'],
  },
  {
    id: 'teri',
    label: 'Teri qichishi, qizarish yoki toshma',
    relatedIds: ['atopik-dermatit', 'eshakemi-kvinke', 'kontakt-dermatit', 'sigir-suti-oqsili'],
  },
  {
    id: 'nafas',
    label: 'Nafas qisishi, xirillash yoki tungi yo‘tal',
    relatedIds: ['bronxial-astma', 'ambroziya-shuvoq', 'uy-changi-kanasi'],
  },
  {
    id: 'oziq',
    label: 'Taomdan keyin lab shishishi yoki qorin og‘rig‘i',
    relatedIds: ['sigir-suti-oqsili', 'yongoq-yeryongoq', 'tuxum-dengiz'],
  },
  {
    id: 'dori',
    label: 'Dori yoki hasharot chaqishidan kuchli reaksiya',
    relatedIds: ['dori-allergiyasi', 'hasharot-zahari', 'eshakemi-kvinke'],
  },
];
