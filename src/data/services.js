export const serviceCategories = [
  {
    id: 'soins-visage',
    name: { fr: 'Soins du visage', ar: 'العناية بالوجه' },
    description: {
      fr: "Des protocoles personnalisés pour révéler l'éclat naturel de votre peau.",
      ar: 'بروتوكولات مخصصة لإبراز الإشراقة الطبيعية لبشرتك.'
    },
    image: '/assets/treatments/soins-visage.jpg',
    items: [
      { name: { fr: 'Soin visage classique', ar: 'عناية كلاسيكية للوجه' }, description: { fr: 'Nettoyage, exfoliation et hydratation pour une peau fraîche et lumineuse.', ar: 'تنظيف وتقشير وترطيب لبشرة نضرة ومشرقة.' } },
      { name: { fr: 'Soin hydratant & éclat', ar: 'عناية مرطّبة ومشرقة' }, description: { fr: 'Un rituel nourrissant pour redonner confort et vitalité aux peaux assoiffées.', ar: 'طقس مغذٍّ يعيد الراحة والحيوية للبشرة المتعطشة.' } },
      { name: { fr: 'Soin spécifique', ar: 'عناية مخصّصة' }, description: { fr: 'Protocole adapté aux besoins de votre peau après diagnostic.', ar: 'بروتوكول ملائم لاحتياجات بشرتك بعد التشخيص.' } }
    ]
  },
  {
    id: 'regard-ongles',
    name: { fr: 'Regard & ongles', ar: 'النظرة والأظافر' },
    description: {
      fr: "Des finitions soignées qui subliment le regard et les mains.",
      ar: 'لمسات متقنة تُبرز جمال النظرة واليدين.'
    },
    image: '/assets/treatments/regard-ongles.jpeg',
    items: [
      { name: { fr: 'Cils', ar: 'الرموش' }, description: { fr: 'Mise en valeur du regard avec des techniques adaptées à votre style.', ar: 'إبراز جمال النظرة بتقنيات تناسب أسلوبك.' } },
      { name: { fr: 'Sourcils', ar: 'الحواجب' }, description: { fr: 'Structuration et soin du sourcil pour un regard harmonieux.', ar: 'تهذيب الحواجب والعناية بها لنظرة متناسقة.' } },
      { name: { fr: 'Manucure & pose', ar: 'العناية بالأظافر والتركيب' }, description: { fr: 'Soin des mains et finitions élégantes, du naturel au sophistiqué.', ar: 'العناية باليدين ولمسات أنيقة من الطبيعي إلى الراقي.' } }
    ]
  },
  {
    id: 'epilation-soins',
    name: { fr: 'Épilation & soins corps', ar: 'إزالة الشعر والعناية بالجسم' },
    description: {
      fr: "Un accompagnement doux et professionnel pour votre bien-être au quotidien.",
      ar: 'مرافقة لطيفة ومهنية لراحتك اليومية.'
    },
    image: '/assets/treatments/epilation-soins-corps.jpeg',
    items: [
      { name: { fr: 'Épilation', ar: 'إزالة الشعر' }, description: { fr: 'Des gestes précis pour une peau nette et douce.', ar: 'لمسات دقيقة لبشرة ناعمة ونظيفة.' } },
      { name: { fr: 'Rituels corps', ar: 'طقوس العناية بالجسم' }, description: { fr: 'Moments de détente et de soin pour le corps.', ar: 'لحظات استرخاء وعناية بالجسم.' } },
      { name: { fr: 'Forfaits mariée & événements', ar: 'عروض العروس والمناسبات' }, description: { fr: 'Une préparation sur mesure pour vos plus beaux jours.', ar: 'تحضير مخصّص لأجمل أيامك.' } }
    ]
  }
];
