import type { TranslationDict } from '../types';

export const en: TranslationDict = {
  locale: 'en',
  dir: 'ltr',
  ogLocale: 'en_US',
  dateLocale: 'en-US',
  seo: {
    title: 'Özel Karataş Dental Clinic | Gaziantep',
    description:
      'Özel Karataş Ağız ve Diş Polikliniği in Şahinbey, Gaziantep. Patient-focused dental care, clear communication, and hygiene for your oral health.',
    ogDescription:
      'A reassuring touch for your smile. Şahintepe, Şahinbey / Gaziantep.',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeAria: 'Özel Karataş Ağız ve Diş Polikliniği Home',
    languageSwitcher: 'Language selection',
    quickContactBar: 'Quick contact bar',
    quickAppointmentForm: 'Quick appointment redirect',
    phoneAria: 'Call by phone',
    whatsappAria: 'Contact via WhatsApp',
    instagramAria: 'Instagram @karatasdental',
    treatmentCategories: 'Treatment categories',
    closeModal: 'Close dialog',
    closeImage: 'Close image',
    prevImage: 'Previous image',
    nextImage: 'Next image',
    prevVideo: 'Previous video',
    nextVideo: 'Next video',
    videoPagination: 'Video pagination',
    galleryPagination: 'Gallery pagination',
    prevReviews: 'Previous reviews',
    nextReviews: 'Next reviews',
    reviewPages: 'Review pages',
    fiveStars: '5 out of 5 stars',
    mapTitle: 'Özel Karataş Ağız ve Diş Polikliniği Google Map',
    heroImageAlt: 'Modern, bright dental clinic examination room with natural light',
    receptionImageAlt: 'Calm, bright dental clinic reception and waiting area',
    logoAlt: 'Original logo of Özel Karataş Ağız ve Diş Polikliniği',
    videoUnsupported: 'Your browser does not support video playback.',
    doctorSelection: 'Doctor selection',
    deleteRequestPrefix: 'delete request',
    goToItemSuffix: 'go to item',
    enlargeSuffix: 'enlarge photo',
    sectionLabel: 'Section',
  },
  clinic: {
    locationShort: 'Şahintepe, Şahinbey / Gaziantep',
    openingNote: 'Opens: 09:00',
    openingDetail:
      'Please call our clinic for up-to-date closing hours and weekly working days.',
    phoneTypes: {
      mobile: 'Mobile & WhatsApp',
      landline: 'Landline',
    },
  },
  nav: {
    links: {
      home: 'Home',
      treatments: 'Treatments',
      beforeAfter: 'Before / After',
      about: 'About',
      doctors: 'Doctors',
      contact: 'Contact',
    },
    bookNow: 'Book Visit',
    bookRequest: 'Request an Appointment',
    whatsappContact: 'Contact on WhatsApp',
  },
  hero: {
    headline: 'A Reassuring Touch for Your Smile.',
    subtitle:
      'At Özel Karataş Ağız ve Diş Polikliniği, we stand by your oral and dental health with an approach that listens, informs clearly, and cares about your individual needs.',
    primaryCta: 'Request Appointment',
    secondaryCta: 'Explore Treatments',
    quickReasonLabel: 'Quick Booking · Treatment or Examination',
    quickDoctorLabel: 'Select Doctor',
    requiredBadge: '(Required)',
    selectDoctorPlaceholder: 'Choose a doctor',
    doctorRequiredError: 'Please select a doctor.',
    quickSubmit: 'Choose Date & Time',
  },
  videos: {
    eyebrow: 'Clinic Videos',
    heading: 'Snapshots from Our Clinical Procedures',
    subtitle:
      'Scroll horizontally to view short clips shared from our clinical procedures.',
    hint: 'Swipe right to watch all 3 videos',
    note: 'Notice: The shared videos contain informational clinical footage. Patient consent and compliance with applicable healthcare advertising regulations should be verified prior to publication.',
    items: {
      'vid-1': {
        label: 'Video 01',
        title: 'Gingival Margin & Restoration Prep',
        description:
          'Close-up preparation step along the gumline prior to restoration.',
      },
      'vid-2': {
        label: 'Video 02',
        title: 'Clinical Examination & Assessment',
        description:
          'Close-up evaluation of structural condition at the gingival border.',
      },
      'vid-3': {
        label: 'Video 03',
        title: 'Implant Impression Stage',
        description:
          'Clinical clip showing the upper-arch implant impression procedure.',
      },
    },
  },
  trust: {
    heading: 'Healthy Smiles, Trustworthy Care',
    subtitle:
      'In caring for your oral and dental health, we work with transparent information, careful attention, and warm communication.',
    items: {
      'patient-focus': {
        title: 'Patient-Centered Care',
        description:
          'Every patient has unique dental needs. We listen to your expectations and guide an assessment tailored to you.',
      },
      hygiene: {
        title: 'Hygiene & Diligence',
        description:
          'We uphold cleanliness, order, and meticulous care in our examination and treatment spaces for every visitor.',
      },
      communication: {
        title: 'Clear Communication',
        description:
          'Before and throughout every procedure, we answer your questions in clear, straightforward, easy-to-understand language.',
      },
      'warm-service': {
        title: 'Warm Hospitality',
        description:
          'We provide a friendly, respectful, and calm environment to make every dental visit comfortable and reassuring.',
      },
    },
  },
  treatments: {
    heading: 'Treatments for Your Oral & Dental Health',
    subtitle:
      'Find concise informational overviews of common oral and dental health treatments below.',
    categories: {
      all: 'All',
      'estetik-koruyucu': 'Aesthetic & Preventive',
      'restoratif-ortodonti': 'Restorative & Orthodontics',
      'implant-cerrahi': 'Implants & Surgery',
    },
    detailsCta: 'Learn More',
    note: 'Notice: The topics above are provided for general informational purposes regarding oral and dental health. Please contact us by phone or WhatsApp for our current service scope and personalized treatment planning.',
    modalNote:
      'You can request an appointment directly to confirm availability and clinical assessment.',
    modalBookCta: 'Book for This Topic',
    modalWhatsappCta: 'Ask on WhatsApp',
    whatsappPrompt: (title) =>
      `Hello, I would like to get information about ${title}.`,
    items: {
      implant: {
        title: 'Dental Implants',
        shortDescription:
          'General overview of fixed tooth replacement options supported by biocompatible jawbone fixtures.',
        detailDescription:
          'A modern treatment option planned for missing teeth after assessing bone structure and overall oral health. Suitability is determined following a dentist examination.',
        imageAlt: 'Dental implant and ceramic crown model on a clean surface',
      },
      canal: {
        title: 'Root Canal Treatment',
        shortDescription:
          'A procedure aimed at cleaning and preserving the root canals of teeth affected by deep decay or sensitivity.',
        detailDescription:
          'Focused on preserving the natural tooth structure, root canal therapy carefully cleans the inner tissues and seals the canals with suitable filling material.',
        imageAlt: 'Glass tooth model and precision endodontic instruments',
      },
      whitening: {
        title: 'Teeth Whitening',
        shortDescription:
          'Aesthetic oral care designed to lighten discoloration over time under professional supervision.',
        detailDescription:
          'Planned after evaluating enamel condition and gum health, whitening treatments take your natural tooth shade into account.',
        imageAlt: 'Dental shade guide on a bright natural clinical surface',
      },
      zirconia: {
        title: 'Zirconia Crowns',
        shortDescription:
          'Metal-free ceramic restoration option known for durability and natural light translucency.',
        detailDescription:
          'Supporting a natural look in both shape and color, zirconia crowns are planned by evaluating chewing function and aesthetic harmony together.',
        imageAlt: 'Zirconia ceramic dental crowns in natural studio light',
      },
      filling: {
        title: 'Dental Fillings',
        shortDescription:
          'Restoring tooth structure lost to decay or fracture using tooth-colored materials.',
        detailDescription:
          'An essential restorative procedure used to protect natural tooth tissue and restore chewing comfort when cavities are detected early.',
        imageAlt: 'Aesthetic composite block and dental mirror',
      },
      scaling: {
        title: 'Scaling & Polishing',
        shortDescription:
          'Preventive care to gently remove tartar buildup from tooth surfaces and along the gumline.',
        detailDescription:
          'Supporting routine oral care, professional dental cleaning helps protect gum health and maintain lasting oral hygiene.',
        imageAlt: 'Hygienic dental mirror and scaling instrument in daylight',
      },
      orthodontics: {
        title: 'Orthodontics / Braces',
        shortDescription:
          'Treatment approach aimed at aligning crowded teeth and improving jaw bite relationships.',
        detailDescription:
          'Fixed bracket systems or clear aligners are planned after an orthodontic evaluation tailored to the patient’s age and dental structure.',
        imageAlt: 'Clear orthodontic aligner resting on a light ceramic tray',
      },
      wisdom: {
        title: 'Wisdom Tooth Extraction',
        shortDescription:
          'Careful removal of impacted, partially erupted, or crowding wisdom teeth after clinical evaluation.',
        detailDescription:
          'For wisdom teeth causing pain, crowding, or misalignment, safe extraction planning is conducted using X-rays and clinical findings.',
        imageAlt: 'Panoramic dental X-ray and jaw model for wisdom tooth review',
      },
    },
  },
  beforeAfter: {
    eyebrow: 'Case Showcase',
    heading: 'Before & After',
    subtitle:
      'Swipe horizontally to view before and after comparisons in a single frame, or click any photo to open it full screen.',
    hint: 'Swipe to browse all 4 photos',
    note: 'Notice: Shared photos are for informational purposes only. Because every individual’s dental structure differs, treatment approaches and outcomes vary by patient. Patient consent and compliance with applicable healthcare regulations should be verified prior to publication.',
    items: {
      'ba-1': {
        label: 'Case 01',
        title: 'Anterior Aesthetic Restoration',
        note: 'Top: before · Bottom: after treatment',
        imageAlt:
          'Before and after comparison of spacing and shade variation on front teeth',
      },
      'ba-2': {
        label: 'Case 02',
        title: 'Missing Teeth & Smile Planning',
        note: 'Top left: before · Top right & bottom: after',
        imageAlt:
          'Before, after, and side view of upper front missing teeth restoration',
      },
      'ba-3': {
        label: 'Case 03',
        title: 'Shade & Contour Harmonization',
        note: 'Top: before · Bottom: after treatment',
        imageAlt:
          'Before and after comparison of front tooth discoloration and wear',
      },
      'ba-4': {
        label: 'Case 04',
        title: 'Upper & Lower Prosthetic Renewal',
        note: 'Top: before · Bottom: after treatment',
        imageAlt:
          'Before and after comparison of extensive missing and worn teeth',
      },
    },
  },
  appointment: {
    eyebrow: 'Online Appointment Request',
    heading: 'Plan Your Visit',
    subtitle:
      'Select your preferred treatment, doctor, date, and time window to prepare a detailed appointment request in seconds.',
    step1Title: 'Treatment or Examination Topic',
    step2Title: 'Select Doctor',
    required: 'Required',
    step3Title: 'Preferred Date & Time',
    quickDateLabel: 'Quick date selection',
    calendarLabel: 'Or pick from calendar',
    timeSlotLabel: 'Preferred time window (Opens: 09:00)',
    timeNote:
      'The clinic opens at 09:00. Your selected slot is a preference, not a confirmed appointment; actual availability is confirmed by our clinic.',
    step4Title: 'Your Contact Information',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g., Your Full Name',
    phoneLabel: 'Phone Number',
    visitTypeLabel: 'Visit Type',
    visitFirst: 'First Visit',
    visitFollowup: 'Follow-up / Ongoing Care',
    notesLabel: 'Additional Note or Concern',
    optional: '(Optional)',
    notesPlaceholder:
      'e.g., tooth sensitivity, discomfort, or alternative preferred days...',
    submitCta: 'Create Appointment Request',
    errors: {
      doctor: 'Please select one of our doctors.',
      name: 'Please enter your full name.',
      phone: 'Please enter a valid phone number.',
      date: 'Please select your preferred date.',
    },
    receipt: {
      badge: 'Request Summary Ready',
      codePrefix: 'Code',
      treatment: 'Treatment',
      doctor: 'Doctor',
      date: 'Date',
      time: 'Preferred Time',
      patient: 'Patient',
      whatsappCta: 'Send on WhatsApp for Confirmation',
      callPrefix: 'Call',
      addToCalendar: 'Add to Calendar',
      copy: 'Copy',
      copied: 'Copied',
      note: 'Your request summary is saved on this device. Please send it via WhatsApp or phone for final confirmation from our clinic.',
    },
    summary: {
      heading: 'Selection Summary',
      reason: 'Topic / Treatment',
      doctor: 'Doctor',
      doctorUnselected: 'Not selected yet (required)',
      dateTime: 'Date & Time',
      visitType: 'Visit Type',
      infoNote:
        'After preparing your request, you can send it via WhatsApp in one tap, call to confirm, or download a calendar reminder (.ics).',
    },
    saved: {
      heading: 'Recent Requests on This Device',
      whatsapp: 'WhatsApp',
      addToCalendar: 'Add to Calendar',
    },
    reasons: {
      general: 'General Check-up / Exam',
      implant: 'Dental Implants',
      canal: 'Root Canal Treatment',
      whitening: 'Teeth Whitening',
      zirconia: 'Zirconia Crowns',
      filling: 'Dental Fillings',
      scaling: 'Scaling & Polishing',
      orthodontics: 'Orthodontics / Braces',
      wisdom: 'Wisdom Tooth Extraction',
      other: 'Other / Not Sure',
    },
    whatsappMessage: {
      greeting: 'Hello, Özel Karataş Ağız ve Diş Polikliniği.',
      intro: 'I would like to share an appointment request:',
      code: 'Request Code',
      reason: 'Topic / Treatment',
      doctor: 'Preferred Doctor',
      date: 'Preferred Date',
      time: 'Preferred Time',
      timeConfirmNote: 'Please confirm availability',
      visitType: 'Visit Type',
      name: 'Full Name',
      phone: 'Phone',
      note: 'Note',
    },
    ics: {
      summaryPrefix: 'Dental Visit Request',
      code: 'Request Code',
      reason: 'Topic',
      doctor: 'Doctor',
      pendingNote: 'Confirmed once approved by the clinic.',
      phone: 'Phone',
    },
  },
  about: {
    eyebrow: 'About Us',
    heading: 'Özel Karataş Ağız ve Diş Polikliniği',
    paragraphs: [
      'Serving patients in Şahinbey, Gaziantep, Özel Karataş Ağız ve Diş Polikliniği focuses on helping every visitor leave feeling heard, well-informed, and safe.',
      'We take care to use clear, understandable language at every step of oral and dental care. Before any procedure, we review your expectations together in a calm clinical space centered on hygiene and comfort.',
      'For us, a positive clinic experience begins not only with the procedure itself, but with trust-based communication and a warm welcome.',
    ],
    locationLabel: 'Location',
    openingLabel: 'Opening Info',
    openingExtra: 'Please call us for up-to-date closing hours.',
  },
  doctors: {
    eyebrow: 'Our Doctors',
    heading: 'Here for Your Oral Health',
    subtitle:
      'We serve you with dentists who listen attentively and explain every step of your care clearly.',
    bookCta: 'Request Appointment',
    photoArea: 'Photo area',
    items: {
      'oguzhan-bozbas': {
        title: 'Dentist',
        photoAlt: 'Portrait of Dt. Oğuzhan Bozbaş',
        note: 'Adopts an open, informative communication style that involves patients in every oral and dental health evaluation.',
      },
      'ayse-bozbas': {
        title: 'Dentist',
        photoAlt: 'Portrait of Dt. Ayşe Bozbaş',
        note: 'Prioritizes patient comfort, hygiene, and a calm clinical experience at every stage of treatment.',
      },
    },
  },
  reviews: {
    eyebrow: 'Google Reviews',
    heading: 'Patient Experiences',
    totalSuffix: 'Google reviews',
    selectionLabel: (count) => `5-star selection (${count} reviews)`,
    showAll: (count) => `Show All (${count})`,
    carouselView: 'Carousel View',
    viewOnMaps: 'View on Google Maps',
    openAllMaps: 'Open All Google Reviews',
    showingRange: (start, end, total) => `Showing: ${start}–${end} / ${total}`,
    listingTotal: (total) => `Listing ${total} five-star reviews.`,
    summaryNote:
      'Below is a selection of 5-star reviews translated from Turkish Google reviews. Google notes that reviews are "unverified".',
    items: {
      r1: {
        relativeDate: '5 months ago',
        quote:
          'At first I was worried about the implant process, but thanks to the clinic’s hygiene and the team’s detailed explanations, I felt very relieved. During treatment…',
      },
      r2: {
        relativeDate: '1 month ago',
        quote:
          'I am usually so afraid of the dentist, yet Dr. Oğuzhan took wonderful care of me with my implant and root canal treatment with zero pain. I am very pleased and recommend them to everyone.',
      },
      r3: {
        relativeDate: '2 months ago',
        quote:
          'I had an implant placed and am very satisfied. Thank you to the doctor; during recovery they stayed attentive and answered every call I made.',
      },
      r4: {
        relativeDate: '2 months ago',
        quote:
          'I am currently undergoing braces treatment and even before finishing there is a noticeable improvement. Thank you for the care and service.',
      },
      r5: {
        relativeDate: '3 months ago',
        quote:
          'I arrived in Gaziantep from Istanbul last evening with severe toothache and called near closing time. They told me to come right in for a root canal…',
      },
      r6: {
        relativeDate: '3 months ago',
        quote:
          'Many thanks to Dr. Ziya and assistant Şevval. They greatly relieved my tooth sensitivity and understood my anxiety. The doctor worked gently and quickly without pain.',
      },
      r7: {
        relativeDate: '5 months ago',
        quote:
          'I had 2–3 root canals here; they saved teeth that several other dentists said had to be extracted, and I have been using them pain-free for years…',
      },
      r8: {
        relativeDate: '3 months ago',
        quote:
          'I visited in the evening with severe tooth pain. Dr. Ziya and assistant Şevval were so caring and even called the next day to check on my pain. Truly grateful.',
      },
      r9: {
        relativeDate: '5 months ago',
        quote:
          'They helped me overcome my fear of the dentist. I had a painless treatment experience and the doctors’ attention was wonderful.',
      },
      r10: {
        relativeDate: '2 months ago',
        quote:
          'Thank you to Dr. Gülben and Dr. Oğuzhan for their meticulous care during my wisdom tooth extraction.',
      },
      r11: {
        relativeDate: '2 months ago',
        quote:
          'Thank you to Dr. Gülben — very gentle hands, skilled at her work, and wonderfully polite and attentive.',
      },
      r12: {
        relativeDate: '9 months ago',
        quote:
          'I came in for a wisdom tooth extraction and Dr. Oğuzhan cared for me so smoothly it felt like a routine extraction. Wishing them continued success.',
      },
      r13: {
        relativeDate: '7 months ago',
        quote:
          'Dr. Oğuzhan first and foremost, along with Dr. Ayşe, Dr. Gülben, and their team, were all very attentive…',
      },
      r14: {
        relativeDate: '2 months ago',
        quote:
          'Thank you to Dr. Gülben for her attention and effort. You can visit with complete peace of mind.',
      },
      r15: {
        relativeDate: '2 years ago',
        quote:
          'I had a root canal treatment and was very pleased — it was painless, the staff were smiling, and the environment was clean and sterile.',
      },
      r16: {
        relativeDate: '2 years ago',
        quote:
          'I recently had a root canal and filling. Despite being nervous, I felt no pain and had no issues at all. Very satisfied.',
      },
      r17: {
        relativeDate: '5 years ago',
        quote:
          'I went nervously for a wisdom tooth extraction, yet thanks to Dr. Oğuzhan I barely felt a thing — gentle and professional. Friendly staff as well.',
      },
      r18: {
        relativeDate: '4 years ago',
        quote:
          'Thanks to Dr. Oğuzhan, I had implants and other treatments with zero pain. He has become our family dentist. Many thanks to him and his team.',
      },
    },
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Get in Touch',
    subtitle:
      'Call our clinic directly or reach us via WhatsApp for information or to schedule your visit.',
    phonesLabel: 'Phone Numbers',
    addressLabel: 'Address',
    directionsCta: 'Directions on Google Maps',
    openingLabel: 'Opening Hour',
    whatsappCta: 'WhatsApp',
    formTitle: 'Quick Message Builder',
    formSubtitle:
      'Fill in your details below to prepare a WhatsApp message directly or copy the formatted text.',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g., Your Full Name',
    phoneLabel: 'Phone',
    messageLabel: 'Message',
    messagePlaceholder: 'Briefly write what you would like to ask about.',
    whatsappSubmit: 'Send via WhatsApp',
    copy: 'Copy',
    copied: 'Copied',
    errors: {
      name: 'Please enter your full name.',
      phone: 'Please enter a valid phone number.',
      message: 'Please write a message of at least 10 characters.',
    },
    techNoteTitle: 'Technical note:',
    techNoteBodyBefore:
      'Server-side email sending is not connected to this form; your entries are neither stored on a server nor emailed automatically. For direct email delivery, connect a backend API (e.g., Express ',
    techNoteBodyAfter: ') with Resend, SMTP, or Formspree.',
    whatsappGreeting: 'Hello, Özel Karataş Ağız ve Diş Polikliniği.',
    whatsappNameLabel: 'Full Name',
    whatsappPhoneLabel: 'Phone',
    whatsappMessageLabel: 'Message',
  },
  footer: {
    quickLinks: 'Quick Links',
    bookAppointment: 'Book Visit',
    contactTitle: 'Contact',
    instagramLabel: 'Instagram',
    mapsCta: 'View on Google Maps',
    copyright: (year, name) => `© ${year} ${name}. All rights reserved.`,
    disclaimer:
      'This website is for general information only; a dentist examination is essential for diagnosis and treatment.',
  },
  floating: {
    whatsapp: 'WhatsApp',
    phone: 'Call',
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    heading: 'Questions You May Have',
    subtitle:
      'Find answers to common questions about oral and dental health and visiting our clinic.',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    ctaHeading: "Couldn't find an answer to your question?",
    ctaButton: 'Contact Us',
    items: {
      'first-visit': {
        question: 'What happens during the first examination?',
        answer:
          'During your first visit, your oral and dental health is evaluated and you are informed about suitable treatment options based on your needs.',
      },
      pain: {
        question: 'Are dental treatments painful?',
        answer:
          'Comfort varies depending on the procedure and each patient’s condition. When needed, local anesthesia is used to support patient comfort.',
      },
      'implant-duration': {
        question: 'How long does implant treatment take?',
        answer:
          'The duration of dental implant treatment may vary depending on oral and bone structure, the treatment plan, and the healing process.',
      },
      'canal-sessions': {
        question: 'How many sessions does root canal treatment take?',
        answer:
          'Depending on the condition of the tooth, root canal treatment may be completed in a single session or require multiple visits.',
      },
      'walk-in': {
        question: 'Can I visit the clinic without an appointment?',
        answer:
          'Please contact our clinic by phone or WhatsApp for information regarding appointments and walk-in availability.',
      },
      children: {
        question: 'Are dental treatments available for children?',
        answer:
          'Please reach out to our clinic directly for up-to-date information on services available for pediatric patients.',
      },
      'treatments-offered': {
        question: 'Which dental treatments are offered?',
        answer:
          'You can contact our clinic for information on implants, root canal treatment, teeth whitening, zirconia crowns, fillings, and other care options. Current service scope should be confirmed with the clinic.',
      },
      'location-access': {
        question: 'How can I reach the clinic?',
        answer:
          'Our clinic is located in Şahintepe Neighborhood, Şahinbey, Gaziantep. You can reach us by phone, WhatsApp, or Google Maps.',
      },
    },
  },
};
