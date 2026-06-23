/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Testimonial, GalleryItem, Reservation } from './types';

export const TRANSLATIONS = {
  fr: {
    navHome: "Accueil",
    navAbout: "À propos",
    navServices: "Savoir-faire",
    navGallery: "Galerie",
    navAvis: "Avis Clients",
    navContact: "Réserver",
    
    heroTitle: "L'art du bien-être & de la beauté médicale",
    heroSubtitle: "Hijama thérapeutique, soins esthétiques sur-mesure et technologies de remodelage corporel de pointe sous l'expertise bienveillante de Dr. Kenza Choujaae.",
    heroBadge: "Cabinet Professionnel d'Esthétique & Cupping Therapy",
    heroCtaBook: "Réserver un soin",
    heroCtaWhatsapp: "Contact WhatsApp",
    
    founderTitle: "Votre Spécialiste de Confiance",
    founderSubtitle: "Rencontrez Dr. Kenza Choujaae",
    founderRole: "Infirmière Diplômée d'État & Spécialiste certifiée en Esthétique",
    founderBio1: "Forte d'un diplôme d'État en soins infirmiers, Dr. Kenza Choujaae a allié la rigueur médicale à la passion de l'esthétique et de la thérapie naturelle. Elle s'est hautement spécialisée pour vous offrir des solutions personnalisées d'excellence en médecine d'éclat, en Hijama traditionnelle et moderne, et en remodelage corporel.",
    founderBio2: "Au centre Dina minceur - nutritionniste soin amincissement, chaque soin commence par un diagnostic minutieux. Dans un espace moderne, hautement hygiénique et apaisant, nous combinons les bienfaits ancestraux du Cupping Therapy aux technologies non-invasives les plus avancées comme le Lifting Colombien pour révéler votre beauté et revitaliser votre corps.",
    founderBadge1: "Infirmière Diplômée d'Etat",
    founderBadge2: "Hygiène Stricte Certifiée",
    founderBadge3: "Matériel Stérile Unique",
    founderBadge4: "Suivi Personnalisé",

    servicesTitle: "Nos Prestations Signature",
    servicesSubtitle: "Des rituels thérapeutiques et esthétiques d'exception adaptés à vos besoins",
    serviceBookCta: "Sélectionner & Réserver",
    
    galleryTitle: "L'Expérience en Images",
    gallerySubtitle: "Découvrez notre centre haut de gamme, nos protocoles stricts de soin et nos résultats certifiés avant/après.",
    galleryBefore: "Avant",
    galleryAfter: "Après",
    galleryFilterAll: "Tout voir",
    galleryFilterCenter: "Le Centre",
    galleryFilterTreatment: "Soins & Outils",
    galleryFilterBeforeAfter: "Résultats (Avant/Après)",
    gallerySubFilterAll: "Tout voir",
    gallerySubFilterAesthetic: "Médecine esthétique",
    gallerySubFilterCupping: "Cupping therapy",
    gallerySubFilterSlimming: "Soins minceur",
    gallerySubFilterLifting: "Lifting colombien",
    gallerySubFilterFaceBody: "Soins visage et corps",
    
    testimonialsTitle: "Ce que disent nos clientes",
    testimonialsSubtitle: "Le témoignage d'une confiance renouvelée au quotidien à Casablanca",
    
    bookingTitle: "Prendre Rendez-vous",
    bookingSubtitle: "Planifiez votre rituel bien-être en quelques instants. Nous vous confirmerons les détails.",
    bookingClosed: "Sélectionnez votre service et votre créneau préféré",
    formName: "Nom et Prénom",
    formPhone: "Numéro de téléphone",
    formService: "Prestation souhaitée",
    formSelectDefault: "Choisissez un soin...",
    formDate: "Date souhaitée",
    formTime: "Créneau horaire",
    formNotes: "Remarques éventuelles (ex: antécédents médicaux)",
    formSubmit: "Enregistrer ma réservation",
    bookingSuccessTitle: "Demande de Réservation Enregistrée !",
    bookingSuccessMsg: "Chère {name}, votre demande pour le soin '{service}' le {date} à {time} a bien été reçue. Pour finaliser instantanément votre rendez-vous et valider le créneau avec le Dr. Kenza, veuillez cliquer sur le bouton ci-dessous pour nous envoyer votre fiche sur WhatsApp.",
    bookingSuccessCta: "Finaliser sur WhatsApp ➜",
    bookingSavedHistory: "Vos réservations à venir",

    contactTitle: "Nous Rejoindre",
    contactSubtitle: "Pour toute question ou demande spécifique, notre équipe est à votre entière écoute.",
    contactHours: "Horaires d'ouverture",
    contactDaily: "Lundi - Dimanche : 09h00 - 20h00",
    contactAddressTitle: "Notre Adresse",
    contactAddressText: "2XCQ+PWP, Fès 30050, Maroc. Un havre de paix élégant, facilement accessible avec un cadre confidentiel et espace haut de gamme.",
    contactSocials: "Suivez notre quotidien",
    contactCardBookingCta: "Réserver Directement",
    contactMapsTitle: "Localisation du Centre"
  },
  ar: {
    navHome: "الرئيسية",
    navAbout: "عن المركز",
    navServices: "خدماتنا",
    navGallery: "معرض الصور",
    navAvis: "آراء الزبونات",
    navContact: "احجزي الآن",
    
    heroTitle: "فن العناية بالصحة والجمال الطبي",
    heroSubtitle: "الحجامة العلاجية، علاجات التجميل المخصصة، وأحدث تقنيات تنسيق القوام تحت إشراف الدكتورة كنزة شجاع، ممرضة معتمدة من الدولة.",
    heroBadge: "مركز متخصص في العناية الجمالية والحجامة الطبية",
    heroCtaBook: "احجزي موعدك الآن",
    heroCtaWhatsapp: "تواصل عبر واتساب",
    
    founderTitle: "أخصائيتك الموثوقة",
    founderSubtitle: "اكتشفي مسار الدكتورة كنزة شجاع",
    founderRole: "ممرضة مجازة من الدولة وأخصائية معتمدة في الطب التجميلي والعلاج بالحجامة",
    founderBio1: "بفضل حصولها على دبلوم الدولة في التمريض، تجمع الدكتورة كنزة شجاع بين الدقة الطبية والخبرة العميقة في التجميل والطب البديل. تخصصت لتقدم لك أفضل الحلول المخصصة في علاجات البشرة، الحجامة التقليدية والعصرية، وتنسيق القوام والرفع الكولومبي.",
    founderBio2: "في 'centre Dina minceur - nutritionniste soin amincissement'، يبدأ كل علاج بتشخيص دقيق لحالتك وحاجيات جسمك. في فضاء عصري ومريح يعتمد أقصى معايير التعقيم والنظافة، ندمج بين فوائد الحجامة العريقة وتقنيات نحت الجسم الحديثة لنمنحك النتائج التي تطمحين إليها بكل أمان.",
    founderBadge1: "ممرضة مجازة من الدولة",
    founderBadge2: "تعقيم طبي صارم للمعدات",
    founderBadge3: "أدوات تستعمل لمرة واحدة",
    founderBadge4: "متابعة طبية شخصية",

    servicesTitle: "خدماتنا المتميزة",
    servicesSubtitle: "باقات متكاملة للعلاج الطبيعي والتجميل ونحت الجسم لتألق دائم وصحة مثالية",
    serviceBookCta: "اختيار وحجز الخدمة",
    
    galleryTitle: "جولة في المركز بالصور",
    gallerySubtitle: "تابعي كواليس علاجاتنا، جودة تجهيزاتنا المعقمة، والنتائج المبهرة قبل وبعد العلاج للزبونات.",
    galleryBefore: "قبل",
    galleryAfter: "بعد",
    galleryFilterAll: "الكل",
    galleryFilterCenter: "المركز",
    galleryFilterTreatment: "الأدوات والعلاج",
    galleryFilterBeforeAfter: "النتائج (قبل / بعد)",
    gallerySubFilterAll: "الكل",
    gallerySubFilterAesthetic: "الطب التجميلي",
    gallerySubFilterCupping: "علاج الحجامة",
    gallerySubFilterSlimming: "تخسيس وتنحيف",
    gallerySubFilterLifting: "الرفع الكولومبي",
    gallerySubFilterFaceBody: "عناية الوجه والجسد",
    
    testimonialsTitle: "شهادات زبوناتنا بكل ود",
    testimonialsSubtitle: "ثقة متجددة يومياً لزبوناتنا الوفيات بمدينة الدار البيضاء",
    
    bookingTitle: "حجز موعد جديد",
    bookingSubtitle: "خطوات بسيطة لتحديد موعدك وحجز حصتك الفردية. سنقوم بتأكيد التفاصيل معك فوراً.",
    bookingClosed: "يرجى تحديد الخدمة المرجوة والوقت المفضل لديك",
    formName: "الاسم الكامل",
    formPhone: "رقم الهاتف",
    formService: "الخدمة المطلوبة",
    formSelectDefault: "اختر نوع الخدمة...",
    formDate: "التاريخ المطلوب",
    formTime: "توقيت الحصة",
    formNotes: "ملاحظات إضافية (أية حالات صحية أو عمليات سابقة)",
    formSubmit: "تأكيد تسجيل الموعد",
    bookingSuccessTitle: "تم تسجيل موعدك بنجاح !",
    bookingSuccessMsg: "عزيزتي {name}، لقد تم استقبال طلبك المبدئي لحجز حصة '{service}' يوم {date} على الساعة {time}. لتأكيد حجزك فوراً وحفظ الخانة الزمنية مع الدكتورة كنزة شجاع، اضغطي على الزر بالأسفل لإرسال بطاقة الحجز المباشر عبر واتساب.",
    bookingSuccessCta: "إتمام الحجز عبر الواتساب ➜",
    bookingSavedHistory: "مواعيدك القادمة المسجلة",

    contactTitle: "تواصل ومعلومات الاتصال",
    contactSubtitle: "فريقنا رهن إشارتك للإجابة على جميع استفساراتك وحجز الحصص الخاصة بك.",
    contactHours: "أوقات العمل الرسمية",
    contactDaily: "الإثنين - الأحد : من 9 صباحاً إلى 8 مساءً",
    contactAddressTitle: "موقع المركز",
    contactAddressText: "2XCQ+PWP, فاس 30050, المغرب. عيادة فاخرة تضمن لكِ أرقى درجات الخصوصية والراحة مع توفر بيئة علاجية مريحة.",
    contactSocials: "تابعي جديدنا يومياً",
    contactCardBookingCta: "احجزي موعدك الآن",
    contactMapsTitle: "خريطة الموقع الجغرافي"
  }
};

export const SERVICES: Record<string, Record<string, Service>> = {
  fr: {
    aesthetic: {
      id: "aesthetic",
      title: "Médecine Esthétique Appliquée",
      category: "medical",
      shortDesc: "Soins d'éclat non-invasifs pour régénérer la peau.",
      longDesc: "Des thérapies cutanées de précision réalisées sous cadre infirmier strict. Stimulation naturelle du collagène, micro-needling stérile avec cocktails de vitamines haut de gamme (Skin Booster), et peeling doux pour retrouver un teint unifié, lisse et éclatant de santé.",
      duration: "45 - 60 min",
      benefits: ["Rajeunissement cellulaire visible", "Atténuation des cicatrices d'acné et taches", "Hydratation profonde de la peau (Skin Booster)", "Éclat immédiat teint fatigué"],
      iconName: "Sparkles",
      price: "À partir de 450 DH"
    },
    cupping: {
      id: "cupping",
      title: "Cupping Therapy Traditionnelle",
      category: "medical",
      shortDesc: "Rituel de détoxification globale et d'équilibre corporel.",
      longDesc: "Une thérapie ancestrale validée par la science médicale moderne. L'application ciblée de ventouses permet d'activer la micro-circulation sanguine, de stimuler le système immunitaire, et d'éliminer les toxines accumulées pour un corps libéré de ses lourdeurs.",
      duration: "45 min",
      benefits: ["Détoxification en profondeur de l'organisme", "Stimulation du système lymphatique", "Amélioration de la vitalité générale", "Régulation du sommeil et du stress"],
      iconName: "FlameKindling", // alternative representation
      price: "250 DH"
    },
    wet: {
      id: "wet",
      title: "Wet Cupping (Hijama Humide)",
      category: "medical",
      shortDesc: "Thérapie par extraction douce pour soulager les maux.",
      longDesc: "Sous cadre infirmier rigoureux (matériel stérile à usage unique), la Hijama humide consiste à faire de micro-incisions superficielles indolores. Idéal pour soulager les douleurs chroniques de dos, la fatigue musculaire, ainsi que pour équilibrer la tension.",
      duration: "60 min",
      benefits: ["Soulagement puissant des douleurs dorsales", "Régulation hormonale & circulatoire", "Élimination active du mauvais cholestérol", "Indolore sous protocole d'hygiène chirurgical"],
      iconName: "Droplet",
      price: "300 DH"
    },
    dry: {
      id: "dry",
      title: "Dry Cupping (Hijama Sèche)",
      category: "medical",
      shortDesc: "Aspiration ciblée pour dénouer les tensions musculaires.",
      longDesc: "Idéal pour les sportives et les personnes souffrant de stress accumulé. Les ventouses sont placées sur les méridiens énergétiques ou les zones de contractures musculaires créant une aspiration douce pour libérer instantanément la douleur physique.",
      duration: "30 min",
      benefits: ["Relâchement des contractures musculaires", "Amélioration de la souplesse des tissus", "Diminution immédiate du stress mental", "Stimulation énergétique des fascias"],
      iconName: "Wind",
      price: "200 DH"
    },
    colombian: {
      id: "colombian",
      title: "Lifting Colombien",
      category: "beauty",
      shortDesc: "Technologie de remodelage pour galber et lisser les fesses.",
      longDesc: "Procédé entièrement non-invasif utilisant un système d'aspiration par ventouses à dépression breveté. Cette action stimule le flux sanguin, favorise le drainage lymphatique et augmente la production locale de collagène pour un effet galbé de manière naturelle.",
      duration: "60 min",
      benefits: ["Galbe fessier rehaussé naturellement", "Réduction visible de la cellulite", "Peau lissée et plus ferme", "Sans injection ni chirurgie douloureuse"],
      iconName: "Accessibility",
      price: "250 DH / Séance"
    },
    slimming: {
      id: "slimming",
      title: "Soins Minceur Performants",
      category: "slimming",
      shortDesc: "Drainages et massages pour sculpter votre silhouette.",
      longDesc: "Combinaison sur-mesure de drainage lymphatique manuel, de palper-rouler profond et de technologies de pointe pour dynamiser le métabolisme, cibler les graisses rebelles, réduire la rétention d'eau et raffermir la silhouette durablement.",
      duration: "50 min",
      benefits: ["Diminution de la rétention d'eau", "Perte de centimètres localisée", "Amélioration de la texture cutanée", "Légèreté et regain d'énergie"],
      iconName: "HeartPulse",
      price: "300 DH / Séance"
    },
    facebody: {
      id: "facebody",
      title: "Soins Visage Luxe & Corps",
      category: "beauty",
      shortDesc: "Nettoyage en profondeur Hydrafacial et rituels relaxants.",
      longDesc: "Un soin de purification extrême et d'hydratation. Notre protocole intègre l'aspiration des comédons, l'infusion de sérum à l'acide hyaluronique et un gommage délicat de l'épiderme, suivi de massages relaxants aux huiles précieuses pour le corps.",
      duration: "75 min",
      benefits: ["Nettoyage profond des impuretés", "Resserrement des pores dilatés", "Relâchement musculaire absolu du corps", "Teint radieux et peau veloutée"],
      iconName: "Flower2",
      price: "400 DH"
    }
  },
  ar: {
    aesthetic: {
      id: "aesthetic",
      title: "الطب التجميلي الاستعراضي",
      category: "medical",
      shortDesc: "علاجات غير جراحية لتحفيز نضارة وإشراقة الخلايا الجلدية.",
      longDesc: "علاجات متطورة للبشرة تتم بأساليب تمريضية دقيقة. تشمل تحفيز الكولاجين الذاتي، تقنية المايكرونيدلينغ بإبر معقمة كوكتيل فيتامينات راقٍ (Skin Booster)، والتقشير اللطيف للتخلص من البقع والكلف وتوحيد لون البشرة.",
      duration: "45 - 60 دقيقة",
      benefits: ["تجديد خلايا البشرة بشكل ملحوظ", "تقليل آثار حب الشباب والتصبغات", "ترطيب عميق وامتلاء طبيعي للجلد", "إشراقة فورية للبشرة المتعبة والمجهدة"],
      iconName: "Sparkles",
      price: "ابتداءً من 450 درهم"
    },
    cupping: {
      id: "cupping",
      title: "الحجامة العلاجية التقليدية",
      category: "medical",
      shortDesc: "حصص تنقية متكاملة لتخليص الجسم من السموم.",
      longDesc: "علاج متوارث أثبتت كفاءته الدراسات الطبية المعاصرة. يتم عبر وضع كؤوس الحجامة في نقاط مدروسة علمياً لتنشيط الدورة الدموية، تعزيز المناعة وتقوية الأعضاء الداخلية لتخليصها من السموم والشوائب المتراكمة.",
      duration: "45 دقيقة",
      benefits: ["تطهير عميق لأعضاء الجسم والدم", "تنشيط خلايا الجهاز الليمفاوي والمناعي", "استعادة الحيوية والنشاط اليومي وعلاج الخمول", "تحسين جودة النوم والتقليل من التوتر والعصبية"],
      iconName: "FlameKindling",
      price: "250 درهم"
    },
    wet: {
      id: "wet",
      title: "الحجامة الرطبة الطبية",
      category: "medical",
      shortDesc: "استخراج الأخلاط والدم الفاسد لتخفيف الآلام المزمنة.",
      longDesc: "تتم باستعمال أدوات معقمة بالكامل وتستعمل لمرة واحدة فقط. عبر خدوش سطحية دقيقة جداً وغير مؤلمة، تساعد الحجامة الرطبة على علاج آلام الظهر الحادة والمفاصل، تنشيط الهرمونات، وتحسين صحة القلب والأوعية الدموية.",
      duration: "60 دقيقة",
      benefits: ["علاج قوي وفعال لآلام الظهر والكتفين والأرق", "موازنة ضغط الدم وتعديل مستويات الهرمونات", "إخراج السموم وتنشيط كريات الدم الحمراء الجديدة", "تنفيذ آمن بالكامل تحت إشراف الدكتورة الممرضة"],
      iconName: "Droplet",
      price: "300 درهم"
    },
    dry: {
      id: "dry",
      title: "الحجامة الجافة والتدليك",
      category: "medical",
      shortDesc: "حجامة مهدئة ومحفزة لفك تشنج العضلات والارهاق.",
      longDesc: "مثالية جداً للرياضيات وللشابات اللواتي يعانين من تشنجات العضلات والتوتر اليومي. تستخدم الكؤوس بتقنية الشفط اللطيف والتدليك الانزلاقي لتنشيط تدفق الدم وفك التصلبات العضلية بشكل فوري ومريح.",
      duration: "30 دقيقة",
      benefits: ["علاج التشنجات والحد من تيبس العضلات", "تحسين مرونة وحركة الأنسجة العضلية", "تهدئة الأعصاب والتخلص الفوري من الضغوطات", "تنشيط طاقة الجسم الحيوية والراحة التامة"],
      iconName: "Wind",
      price: "200 درهم"
    },
    colombian: {
      id: "colombian",
      title: "الرفع الكولومبي (Lifting)",
      category: "beauty",
      shortDesc: "تقنية ممتازة وغير جراحية لنحت المؤخرة وشد السيلوليت.",
      longDesc: "تقنية متطورة تعتمد على الشفط السلبي اللطيف بنظام كؤوس السيليكون المصممة خصيصاً لتعبئة المؤخرة ونحت القوام. تحفز تدفق الدم والليمف وتزيد إفراز الكولاجين لرفع وشد حقيقي ودائم بصفة طبيعية وبدون ألم.",
      duration: "60 دقيقة",
      benefits: ["شد ورفع طبيعي وآمن 100% بدون جراحة", "تقليل مظهر السيلوليت والجلد المترهل بشكل كبير", "تحسين نسيج الجلد ونعومة فائقة في المنطقة", "نتائج مدهشة تظهر تدريجياً من الحصص الأولى"],
      iconName: "Accessibility",
      price: "250 درهم / حصة"
    },
    slimming: {
      id: "slimming",
      title: "باقات التخسيس والتنحيف الفعال",
      category: "slimming",
      shortDesc: "حصص تدليك ونحت لتفتيت الدهون المتراكمة في الجسم.",
      longDesc: "دمج احترافي بين التدليك اليدوي اللمفاوي، تقنية 'البالبي رولي'، وأحدث الأجهزة المخصصة لتنشيط الحرق ومحاربة احتباس السوائل وتعديل السيلوليت العنيد في منطقة البطن، الأرداف والذراعين لتملكي قواماً مثالياً ومتناسقاً.",
      duration: "50 دقيقة",
      benefits: ["طرد السوائل والحد من احتباس الماء والانتفاخ", "خسارة سنتيمترات حقيقية من القياس في المناطق المستهدفة", "تحسين مرونة ونسيج الجسم بشكل دائم وجميل", "الإحساس بالخفة والراحة الجسدية الكبيرة"],
      iconName: "HeartPulse",
      price: "300 درهم / حصة"
    },
    facebody: {
      id: "facebody",
      title: "عناية الوجه الفاخرة والجسد",
      category: "beauty",
      shortDesc: "تنظيف عميق هيدرافيشال وعلاجات مغذية لبشرة كالحرير.",
      longDesc: "بروتوكول تجميلي متكامل لتنظيف مسام البشرة بعمق، شفط الرؤوس السوداء وضخ أحماض الهيالورونيك المغذية وتنشيط النضارة الفورية، تليها حصص تقشير وماسكات ذهبية وتدليك مهدئ للجسم للوصول إلى الاسترخاء المطلق.",
      duration: "75 دقيقة",
      benefits: ["تنظيف حقيقي وعميق لأوساخ ودهون البشرة", "تضييق المسامات الواسعة للوجه ومنحها نضارة فورية", "استرخاء عضلي ونفسي شامل للجسم", "ملمس ناعم كبشرة الأطفال للوجه والرقبة"],
      iconName: "Flower2",
      price: "400 درهم"
    }
  }
};

export const TESTIMONIALS: Record<string, Testimonial[]> = {
  fr: [
    {
      id: "t1",
      name: "Salma Bennani",
      rating: 5,
      text: "Dr. Kenza est merveilleuse ! En tant qu'infirmière, son professionnalisme et son hygiène irréprochable m'ont tout de suite rassurée pour ma première séance de Wet Cupping (Hijama). Mes douleurs de dos constantes ont disparu dès le lendemain. Je recommande à 1000% !",
      service: "Wet Cupping (Hijama Humide)",
      date: "Mai 2026",
      location: "Casablanca"
    },
    {
      id: "t2",
      name: "Leila Mezouar",
      rating: 5,
      text: "J'ai testé la cure de Lifting Colombien combinée avec les soins minceur. Le résultat sur le fessier et la cellulite est incroyable et surtout naturel ! L'ambiance au centre est super chaleureuse, propice à la détente. Merci infiniment Dina Minceur.",
      service: "Lifting Colombien",
      date: "Juin 2026",
      location: "Gauthier"
    },
    {
      id: "t3",
      name: "Yasmine Belkady",
      rating: 5,
      text: "Le soin visage luxe Hydrafacial est magique pour les pores et le teint. Ma peau est repulpée et lumineuse. Dr. Choujaae prend vraiment le temps d'expliquer chaque protocole. On se sent chouchoutée en toute sécurité médicale.",
      service: "Soins Visage Luxe",
      date: "Avril 2026",
      location: "Anfa, Casablanca"
    },
    {
      id: "t4",
      name: "Aminata DIOP",
      rating: 5,
      text: "La Hijama Sèche m'aide énormément à libérer le stress accumulé d'un travail de bureau fatiguant. Les tensions de mes épaules s'évanouissent après chaque passage chez Dr. Kenza. Un véritable havre de paix.",
      service: "Dry Cupping (Hijama Sèche)",
      date: "Juin 2026",
      location: "Belvédère"
    }
  ],
  ar: [
    {
      id: "t1",
      name: "سلمى بناني",
      rating: 5,
      text: "دكتورة كنزة قمة في المعاملة والمهنية ! بصفتها ممرضة مجازة بالدولة تريح البال وتخدم في ظروف تعقيم مثالية. الحجامة الرطبة عندها روعة، تخلصت من آلام الظهر اللي كانت معذباني من سنوات. الله يجازيها بكل خير !",
      service: "الحجامة الرطبة الطبية",
      date: "مايو 2026",
      location: "الدار البيضاء"
    },
    {
      id: "t2",
      name: "ليلى مزوار",
      rating: 5,
      text: "درت حصص الرفع الكولومبي مع مساج تنحيف الجسم، الصراحة النتيجة ممتازة وبان الفرق من الحصص الأولى، الجلد تشد والسيلوليت نقص بزاف بصفة طبيعية وعادية. تعامل راقٍ ومركز غزال ومتول ومريح.",
      service: "الرفع الكولومبي (Lifting)",
      date: "يونيو 2026",
      location: "حي غوتييه"
    },
    {
      id: "t3",
      name: "ياسمين بلقاضي",
      rating: 5,
      text: "تنظيف الوجه الهيدرافيشال والماسكات المغذية عندها معجزة للبشرة. وجهي رجع رطب وكيلمع فيه النضارة، دكتورة كنزة كتعطي الخاطر للزبونات وتنصحك ببروتوكولات كتناسب بشرتك بالضبط.",
      service: "عناية الوجه الفاخرة والجسد",
      date: "أبريل 2026",
      location: "أنفا، الدار البيضاء"
    },
    {
      id: "t4",
      name: "أمينتا ديوب",
      rating: 5,
      text: "الحجامة الجافة عند الدكتورة كنزة كتعاوني بزاف للتخلص من عياء وضغوطات العمل الأسبوعية، كنزول العياء والتشنج نهائياً من كتافي بعد كل حصة. تبارك الله عليك دكتورة وعلى نظافة المركز.",
      service: "الحجامة الجافة والتدليك",
      date: "يونيو 2026",
      location: "حي بلفيدير"
    }
  ]
};

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Espace d'accueil luxueux et chaleureux",
    titleAr: "قاعة الاستقبال الفاخرة والمريحة",
    category: "center",
    image: "/src/assets/images/luxury_clinic_hero_1781919979208.jpg",
    desc: "Un accueil soigné guidé par nos couleurs rose poudré et or pour vous sentir bien dès votre arrivée.",
    descAr: "استقبال دافئ وأنيق يعكس فخامة مركزنا لضمان راحتكِ واسترخائكِ منذ اللحظة الأولى."
  },
  {
    id: "g2",
    title: "Table de soin et équipement de Hijama stérile",
    titleAr: "طاولة العلاج ومعدات الحجامة المعقمة",
    category: "treatment",
    image: "/src/assets/images/luxury_cupping_therapy_1781919993503.jpg",
    desc: "Un cadre de soin chirurgical, matériel de marque certifié CE et verre d'extraction désinfecté de pointe.",
    descAr: "بيئة علاجية مطابقة لأعلى المعايير الطبية، مع أدوات معقمة ذات استخدام واحد لسلامتكِ المطلقة."
  },
  {
    id: "g3",
    title: "Soin facial d'exception & Diagnostic",
    titleAr: "علاجات الوجه المتطورة وتشخيص البشرة",
    category: "treatment",
    image: "/src/assets/images/skincare_face_care_1781920005354.jpg",
    desc: "Soins médicaux dermatologiques contrôlés pour une hydratation en profondeur et un lissage cutané intense.",
    descAr: "بروتوكولات متخصصة للعناية بالبشرة تحت إشراف طبي معتمد لإعادة النضارة والشباب لوجهكِ."
  },
  {
    id: "g6",
    title: "Kit Ventouses Professionnel Individuel",
    titleAr: "مجموعة أكواب الحجامة الطبية المخصصة لكل زبونة",
    category: "treatment",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
    desc: "Nous utilisons des ventouses à usage unique de qualité médicale jetées après chaque séance.",
    descAr: "نلتزم باستخدام كؤوس معقمة ذات استعمال فردي يتم التخلص منها فوراً بعد كل جلسة بشكل بيئي آمن."
  },
  {
    id: "ba1",
    title: "Soin Silhouette & Amincissement Ventre",
    titleAr: "علاج تنحيف وشد منطقة البطن",
    category: "before-after",
    image: "https://i.postimg.cc/hPtpRn3B/2.png",
    beforeImage: "https://i.postimg.cc/4NxBRGFC/1.png",
    afterImage: "https://i.postimg.cc/hPtpRn3B/2.png",
    desc: "Perte centimétrique visible et raffermissement cutané dès la 4ème séance de notre protocole Dina.",
    descAr: "نقص واضح في القياسات السنتيمترية وشد ترهلات البطن بعد الحصة الرابعة من بروتوكول دينا الخاص.",
    subcategory: "slimming"
  },
  {
    id: "ba2",
    title: "Remodelage & Lifting des Fessiers",
    titleAr: "نحت القوام وتمليس السيلوليت",
    category: "before-after",
    image: "https://i.postimg.cc/rFwQ2TYc/4.png",
    beforeImage: "https://i.postimg.cc/4NxBRGFT/3.png",
    afterImage: "https://i.postimg.cc/rFwQ2TYc/4.png",
    desc: "Peau raffermie et réduction notable des capitons adipeux grâce au palper-rouler de pointe.",
    descAr: "تحسين ملمس الجلد ونحت الفخذين وتقليل السيلوليت بشكل ملحوظ بفضل تقنية محاربة السيلوليت المتطورة.",
    subcategory: "lifting"
  },
  {
    id: "ba3",
    title: "Drainage Lymphatique Esthétique",
    titleAr: "التصريف اللمفاوي للتخسيس وشد الجلد",
    category: "before-after",
    image: "https://i.postimg.cc/rFwQ2TYc/4.png", // fallback placeholder for card
    beforeImage: "https://i.postimg.cc/kXgfPChC/5.png",
    afterImage: "https://i.postimg.cc/hPtpRn34/6.png",
    desc: "Traitement ciblé pour l'affinage des cuisses et l'ancrage musculaire de la zone fessière.",
    descAr: "علاج مخصص لتنحيف وتنسيق الفخذين وشد البشرة بفاعلية وتخفيف احتباس السوائل.",
    subcategory: "slimming"
  },
  {
    id: "ba4",
    title: "Amincissement Ciblée & Tonicité",
    titleAr: "تخسيس موضعي متطور وشد الخصر",
    category: "before-after",
    image: "https://i.postimg.cc/c4LXGW5J/8.png",
    beforeImage: "https://i.postimg.cc/nch0fxwF/7.png",
    afterImage: "https://i.postimg.cc/c4LXGW5J/8.png",
    desc: "Galbe sculpté et texture cutanée régénérée en profondeur grâce à nos soins non-invasifs.",
    descAr: "تفتيت الدهون المتراكمة وشد محيط الخصر للحصول على قوام متناسق بامتياز.",
    subcategory: "slimming"
  },
  {
    id: "ba5",
    title: "Lipolyse & Remodelage Abdominal",
    titleAr: "نحت البطن والخصر وتفتيت الدهون",
    category: "before-after",
    image: "https://i.postimg.cc/tC42GbmJ/10.png",
    beforeImage: "https://i.postimg.cc/Qxd0ZDnt/9.png",
    afterImage: "https://i.postimg.cc/tC42GbmJ/10.png",
    desc: "Sensation de légèreté et perte de volume abdominale rapide après une cure personnalisée.",
    descAr: "نتائج دقيقة في نحت منطقة البطن والخواصر وإبراز تناسق القوام مع د. كنزة شجاع.",
    subcategory: "slimming"
  },
  {
    id: "ba6",
    title: "Raffermissement & Anti-Capitons",
    titleAr: "علاج السيلوليت المستعصي وشد الساقين",
    category: "before-after",
    image: "https://i.postimg.cc/02yc1vHz/12.png",
    beforeImage: "https://i.postimg.cc/65pYxK1y/11.png",
    afterImage: "https://i.postimg.cc/02yc1vHz/12.png",
    desc: "Diminution drastique de la cellulite incrustée pour des courbes visiblement lissées.",
    descAr: "تخسيس موضعي وتخلص تام من مظهر قشرة البرتقال على الفخذين لتنعيم البشرة وسحب السموم.",
    subcategory: "slimming"
  },
  {
    id: "ba7",
    title: "Lifting Non-Invasif des Fessiers",
    titleAr: "شد ورفع الأرداف بدون جراحة",
    category: "before-after",
    image: "https://i.postimg.cc/pXLqMv19/14.png",
    beforeImage: "https://i.postimg.cc/c4kTszV0/13.png",
    afterImage: "https://i.postimg.cc/pXLqMv19/14.png",
    desc: "Rehaussement naturel du galbe et amélioration notable de l'élasticité cutanée.",
    descAr: "رفع وشد الفخذين والأرداف بطريقة طبيعية وآمنة تماماً لتحسين مرونة ونعومة الجلد.",
    subcategory: "lifting"
  },
  {
    id: "ba8",
    title: "Dermologie & Ultra-Remodelage",
    titleAr: "نحت الجسم وتحديد كتل القوام",
    category: "before-after",
    image: "https://i.postimg.cc/CK2z5GFy/18.png",
    beforeImage: "https://i.postimg.cc/26B3Z15c/17.png",
    afterImage: "https://i.postimg.cc/CK2z5GFy/18.png",
    desc: "Réduction ciblée de la surcharge graisseuse et correction de la cellulite adipeuse.",
    descAr: "علاج متطور لتنعيم كتل الدهون وشد الجلد المترهل بكفاءة عالية في مركز دينا.",
    subcategory: "slimming"
  },
  {
    id: "ba9",
    title: "Sculpture Corporelle & Tonification",
    titleAr: "تنحيف أفخاذ دقيق وصقل القوام",
    category: "before-after",
    image: "https://i.postimg.cc/rFZg8Hvm/20.png",
    beforeImage: "https://i.postimg.cc/J4YK1F9z/19.png",
    afterImage: "https://i.postimg.cc/rFZg8Hvm/20.png",
    desc: "Traitement de choc contre le relâchement cutané avec un drainage lymphatique régulier.",
    descAr: "تقليص محيط الفخذين والخصر وشد الجلد المترهل بنشاط دائم تحت إشراف طبي معتمد.",
    subcategory: "slimming"
  },
  {
    id: "ba10",
    title: "Régulation Métabolique Minceur",
    titleAr: "تحفيز حرق الدهون وإعادة تشكيل الجسم",
    category: "before-after",
    image: "https://i.postimg.cc/157M9dL4/22.png",
    beforeImage: "https://i.postimg.cc/MK3tWLhH/21.png",
    afterImage: "https://i.postimg.cc/157M9dL4/22.png",
    desc: "Optimisation de la silhouette par des séances de thérapie régénérante sous contrôle.",
    descAr: "الحصول على بطن مسطح ومشدود مع تماثل مثالي لأنسجة الجسم بفضل الحجامة والتخسيس المدمج.",
    subcategory: "slimming"
  },
  {
    id: "ba11",
    title: "Lipo-remodelage & Lissage de Peau",
    titleAr: "صقل الجسم وإزالة تكتلات الدهون",
    category: "before-after",
    image: "https://i.postimg.cc/RVpGMYj3/24.png",
    beforeImage: "https://i.postimg.cc/MK3tWLhv/23.png",
    afterImage: "https://i.postimg.cc/RVpGMYj3/24.png",
    desc: "Traitement de lissage corporel exclusif combinant ventouses et massages ciblés.",
    descAr: "تصريف وحرق تراكمات الدهون للحصول على ساقين مصقولتين تماماً وخاليتين من الترهلات.",
    subcategory: "slimming"
  },
  {
    id: "ba12",
    title: "Soin Détox & Relance Circulatoire",
    titleAr: "علاج الحجامة والديتوكس واستعادة النشاط",
    category: "before-after",
    image: "https://i.postimg.cc/c4kTszVs/16.png",
    beforeImage: "https://i.postimg.cc/9Fg1Wkvc/15.png",
    afterImage: "https://i.postimg.cc/c4kTszVs/16.png",
    desc: "Aide à drainer les zones d'eau et à restaurer l'élasticité saine du tissu adipeux.",
    descAr: "تفتيت تجمعات السيلوليت وتنشيط الدورة الدموية الكبرى في الفخذين بفاعلية وأمان.",
    subcategory: "cupping"
  },
  {
    id: "ba13",
    title: "Soin Skin Booster & Éclat Intense",
    titleAr: "علاج سكن بوستر ونضارة البشرة الفورية",
    category: "before-after",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
    desc: "Peau régénérée en profondeur, diminution des irrégularités de teint et fini ultra-lumineux.",
    descAr: "تجديد عميق لخلايا البشرة، توحيد اللون والحصول على بشرة نضرة ومشرقة.",
    subcategory: "aesthetic"
  },
  {
    id: "ba14",
    title: "Soin Hydrafacial Multi-Technologique & Éclat",
    titleAr: "هيدرافيشال متكامل وتنظيف عميق للبشرة",
    category: "before-after",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
    desc: "Comédons éliminés, pores resserrés et grain de peau incroyablement lissé dès la première séance.",
    descAr: "التخلص من الرؤوس السوداء وتضييق المسام الواسعة مع نعومة فائقة تبدأ من الجلسة الأولى.",
    subcategory: "facebody"
  }
];

export const TIME_SLOTS = [
  "09:00 - 10:00",
  "10:15 - 11:15",
  "11:30 - 12:30",
  "14:00 - 15:00",
  "15:15 - 16:15",
  "16:30 - 17:30",
  "17:45 - 18:45",
  "19:00 - 20:00"
];

// Helper to pre-populate custom WhatsApp texts
export function buildWhatsAppLink(res: Reservation, lang: 'fr' | 'ar'): string {
  const phone = "212660000000"; // Center actual WhatsApp. Let's make it easy to text.
  const text = lang === 'fr' 
    ? `Bonjour Dr. Kenza, je souhaite finaliser ma réservation au centre Dina minceur - nutritionniste soin amincissement.
*Nom :* ${res.name}
*Téléphone :* ${res.phone}
*Soin choisi :* ${res.service}
*Date souhaitée :* ${res.date}
*Créneau horaire :* ${res.timeSlot}
*Remarques :* ${res.notes || 'Aucune'}
Merci de me confirmer la disponibilité !`
    : `السلام عليكم الدكتورة كنزة، أريد تأكيد حجز موعدي في مركز centre Dina minceur - nutritionniste soin amincissement.
*الاسم :* ${res.name}
*الهاتف :* ${res.phone}
*الحصة المطلوبة :* ${res.service}
*التاريخ :* ${res.date}
*توقيت الحصة :* ${res.timeSlot}
*ملاحظات :* ${res.notes || 'لا يوجد'}
شكراً لكِ وفي انتظار تأكيدك !`;

  return `https://wa.me/212707031618?text=${encodeURIComponent(text)}`; // Realistic Moroccan formatting
}
