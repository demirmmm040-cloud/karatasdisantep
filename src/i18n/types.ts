export type Locale = 'tr' | 'en' | 'ar';

export type TextDir = 'ltr' | 'rtl';

export type NavLinkKey =
  | 'home'
  | 'treatments'
  | 'beforeAfter'
  | 'about'
  | 'doctors'
  | 'contact';

export type TreatmentCategoryKey =
  | 'all'
  | 'estetik-koruyucu'
  | 'restoratif-ortodonti'
  | 'implant-cerrahi';

export type TreatmentId =
  | 'implant'
  | 'canal'
  | 'whitening'
  | 'zirconia'
  | 'filling'
  | 'scaling'
  | 'orthodontics'
  | 'wisdom';

export type AppointmentReasonId =
  | 'general'
  | 'implant'
  | 'canal'
  | 'whitening'
  | 'zirconia'
  | 'filling'
  | 'scaling'
  | 'orthodontics'
  | 'wisdom'
  | 'other';

export type FaqItemId =
  | 'first-visit'
  | 'pain'
  | 'implant-duration'
  | 'canal-sessions'
  | 'walk-in'
  | 'children'
  | 'treatments-offered'
  | 'location-access';

export interface TranslationDict {
  locale: Locale;
  dir: TextDir;
  ogLocale: string;
  dateLocale: string;
  seo: {
    title: string;
    description: string;
    ogDescription: string;
  };
  a11y: {
    skipToContent: string;
    mainNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    languageSwitcher: string;
    quickContactBar: string;
    quickAppointmentForm: string;
    phoneAria: string;
    whatsappAria: string;
    instagramAria: string;
    treatmentCategories: string;
    closeModal: string;
    closeImage: string;
    prevImage: string;
    nextImage: string;
    prevVideo: string;
    nextVideo: string;
    videoPagination: string;
    galleryPagination: string;
    prevReviews: string;
    nextReviews: string;
    reviewPages: string;
    fiveStars: string;
    mapTitle: string;
    heroImageAlt: string;
    receptionImageAlt: string;
    logoAlt: string;
    videoUnsupported: string;
    doctorSelection: string;
    deleteRequestPrefix: string;
    goToItemSuffix: string;
    enlargeSuffix: string;
    sectionLabel: string;
  };
  clinic: {
    locationShort: string;
    openingNote: string;
    openingDetail: string;
    phoneTypes: {
      mobile: string;
      landline: string;
    };
  };
  nav: {
    links: Record<NavLinkKey, string>;
    bookNow: string;
    bookRequest: string;
    whatsappContact: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    quickReasonLabel: string;
    quickDoctorLabel: string;
    requiredBadge: string;
    selectDoctorPlaceholder: string;
    doctorRequiredError: string;
    quickSubmit: string;
  };
  videos: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    hint: string;
    note: string;
    items: Record<
      'vid-1' | 'vid-2' | 'vid-3',
      {
        label: string;
        title: string;
        description: string;
      }
    >;
  };
  trust: {
    heading: string;
    subtitle: string;
    items: Record<
      'patient-focus' | 'hygiene' | 'communication' | 'warm-service',
      {
        title: string;
        description: string;
      }
    >;
  };
  treatments: {
    heading: string;
    subtitle: string;
    categories: Record<TreatmentCategoryKey, string>;
    detailsCta: string;
    note: string;
    modalNote: string;
    modalBookCta: string;
    modalWhatsappCta: string;
    whatsappPrompt: (title: string) => string;
    items: Record<
      TreatmentId,
      {
        title: string;
        shortDescription: string;
        detailDescription: string;
        imageAlt: string;
      }
    >;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    hint: string;
    note: string;
    items: Record<
      'ba-1' | 'ba-2' | 'ba-3' | 'ba-4',
      {
        label: string;
        title: string;
        note: string;
        imageAlt: string;
      }
    >;
  };
  appointment: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    required: string;
    step3Title: string;
    quickDateLabel: string;
    calendarLabel: string;
    timeSlotLabel: string;
    timeNote: string;
    step4Title: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    visitTypeLabel: string;
    visitFirst: string;
    visitFollowup: string;
    notesLabel: string;
    optional: string;
    notesPlaceholder: string;
    submitCta: string;
    errors: {
      doctor: string;
      name: string;
      phone: string;
      date: string;
    };
    receipt: {
      badge: string;
      codePrefix: string;
      treatment: string;
      doctor: string;
      date: string;
      time: string;
      patient: string;
      whatsappCta: string;
      callPrefix: string;
      addToCalendar: string;
      copy: string;
      copied: string;
      note: string;
    };
    summary: {
      heading: string;
      reason: string;
      doctor: string;
      doctorUnselected: string;
      dateTime: string;
      visitType: string;
      infoNote: string;
    };
    saved: {
      heading: string;
      whatsapp: string;
      addToCalendar: string;
    };
    reasons: Record<AppointmentReasonId, string>;
    whatsappMessage: {
      greeting: string;
      intro: string;
      code: string;
      reason: string;
      doctor: string;
      date: string;
      time: string;
      timeConfirmNote: string;
      visitType: string;
      name: string;
      phone: string;
      note: string;
    };
    ics: {
      summaryPrefix: string;
      code: string;
      reason: string;
      doctor: string;
      pendingNote: string;
      phone: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: [string, string, string];
    locationLabel: string;
    openingLabel: string;
    openingExtra: string;
  };
  doctors: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    bookCta: string;
    photoArea: string;
    items: Record<
      'oguzhan-bozbas' | 'ayse-bozbas',
      {
        title: string;
        photoAlt: string;
        note: string;
      }
    >;
  };
  reviews: {
    eyebrow: string;
    heading: string;
    totalSuffix: string;
    selectionLabel: (count: number) => string;
    showAll: (count: number) => string;
    carouselView: string;
    viewOnMaps: string;
    openAllMaps: string;
    showingRange: (start: number, end: number, total: number) => string;
    listingTotal: (total: number) => string;
    summaryNote: string;
    items: Record<
      string,
      {
        relativeDate: string;
        quote: string;
      }
    >;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    phonesLabel: string;
    addressLabel: string;
    directionsCta: string;
    openingLabel: string;
    whatsappCta: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    whatsappSubmit: string;
    copy: string;
    copied: string;
    errors: {
      name: string;
      phone: string;
      message: string;
    };
    techNoteTitle: string;
    techNoteBodyBefore: string;
    techNoteBodyAfter: string;
    whatsappGreeting: string;
    whatsappNameLabel: string;
    whatsappPhoneLabel: string;
    whatsappMessageLabel: string;
  };
  footer: {
    quickLinks: string;
    bookAppointment: string;
    contactTitle: string;
    instagramLabel: string;
    mapsCta: string;
    copyright: (year: number, name: string) => string;
    disclaimer: string;
  };
  floating: {
    whatsapp: string;
    phone: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    expandAll: string;
    collapseAll: string;
    ctaHeading: string;
    ctaButton: string;
    items: Record<
      FaqItemId,
      {
        question: string;
        answer: string;
      }
    >;
  };
}
