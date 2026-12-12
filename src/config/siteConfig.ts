export type ServiceIconKey =
  | 'borewell-pump'
  | 'tap-leak'
  | 'pipe-leak'
  | 'bathroom-fitting'
  | 'kitchen-drain'
  | 'toilet-flush'
  | 'water-tank'
  | 'geyser-line'
  | 'more-other';

export interface PlumbingServiceItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  description: string;
  /** Optional custom CTA text for the service card (defaults to 'Enquire for this repair'). */
  ctaLabel?: string;
  icon: ServiceIconKey;
  /** Toggle to false before publishing if the owner does not offer this work. */
  enabled: boolean;
  /** Controls whether the service is shown in the Services grid. */
  featuredInRow: boolean;
  /** Photo revealed when hovering over the service card. */
  imageSrc?: string;
  imageAlt?: string;
}

export interface WorkGalleryItem {
  id: string;
  serviceId: string;
  categoryLabel: string;
  src: string;
  alt: string;
  title: string;
  locality: string;
  workSummary: string;
  partsUsed: string;
  outcome: string;
}

export interface ClientReviewItem {
  id: string;
  customerName: string;
  locality: string;
  serviceLabel: string;
  rating: number;
  comment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialProfilesConfig {
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  x: string;
  googleBusinessProfile: string;
}

export interface SiteConfig {
  /**
   * Production domain used for canonical URLs and JSON-LD.
   * Update this before deploying to your live domain (and sync public/sitemap.xml + public/robots.txt).
   */
  productionDomain: string;
  seo: {
    title: string;
    description: string;
    ogLocale: string;
  };
  business: {
    displayName: string;
    roleSubtitle: string;
    description: string;
    mobileDisplay: string;
    phoneHref: string;
    telephoneE164: string;
    email: string;
    emailHref: string;
    city: string;
    state: string;
    country: string;
    serviceAreaLabel: string;
    /** Optional fields: only fill when owner confirms exact details. */
    streetAddress: string;
    postalCode: string;
    openingHours: string[];
  };
  whatsapp: {
    /**
     * Treat the mobile number as the proposed WhatsApp number.
     * Set `enabled: false` before launch if WhatsApp is unavailable on this number.
     */
    enabled: boolean;
    numberConfirmedByOwner: boolean;
    /** Digits with country code, no '+' or spaces (e.g. '918171763253'). */
    number: string;
    directLink: string;
    /**
     * Editable WhatsApp enquiry draft. Placeholders: [service], [locality], [description], [name].
     */
    messageTemplate: string;
  };
  media: {
    /** Illustrative hero photography. */
    heroIllustrativeImage: {
      src: string;
      alt: string;
      caption: string;
    };
    /** Portrait of Rishipal Kashyap for the About section. */
    ownerPortraitUrl: string;
    ownerPortraitAlt: string;
    /** Filterable My Works gallery items (grid shows only images; modal reveals details). */
    completedWorkGallery: WorkGalleryItem[];
  };
  localities: {
    /**
     * Add confirmed Bareilly localities here once verified by the owner, e.g.:
     * ['Civil Lines', 'Rajendra Nagar', 'DD Puram', 'Subhash Nagar', 'Izzatnagar']
     */
    confirmed: string[];
    pendingMessage: string;
  };
  services: PlumbingServiceItem[];
  reviews: ClientReviewItem[];
  faqs: FaqItem[];
  socialProfiles: SocialProfilesConfig;
}

export const siteConfig: SiteConfig = {
  productionDomain: 'https://rishipalkashyap.in',
  seo: {
    title: 'Plumber in Bareilly | Rishipal Kashyap',
    description:
      'Need a plumber in Bareilly? Rishipal Kashyap handles borewell & hand pump installation, tap leaks, pipe repairs, and bathroom fittings. Call +91 81717 63253.',
    ogLocale: 'en_IN',
  },
  business: {
    displayName: 'Rishipal Kashyap',
    roleSubtitle: 'Plumber · Bareilly',
    description: 'Local plumber in Bareilly, Uttar Pradesh',
    mobileDisplay: '+91 81717 63253',
    phoneHref: 'tel:+918171763253',
    telephoneE164: '+918171763253',
    email: 'rishipal.plumber@gmail.com',
    emailHref: 'mailto:rishipal.plumber@gmail.com',
    city: 'Bareilly',
    state: 'Uttar Pradesh',
    country: 'India',
    serviceAreaLabel: 'Bareilly, Uttar Pradesh, India',
    streetAddress: '',
    postalCode: '',
    openingHours: [],
  },
  whatsapp: {
    enabled: true,
    numberConfirmedByOwner: false,
    number: '918171763253',
    directLink: 'https://wa.me/918171763253',
    messageTemplate:
      'Namaste Rishipal ji, mujhe [service] ke liye plumber chahiye. Meri locality [locality], Bareilly hai. Problem: [description]. Mera naam [name] hai. Aap visit ke liye kab available hain?',
  },
  media: {
    heroIllustrativeImage: {
      src: '/assets/aistudio/Indian_Plumber_Repairing_a_Sink_239769d4.png_457af776.png',
      alt: 'Plumber repairing a sink pipe connection with a wrench and toolbox',
      caption: 'Doorstep plumbing repairs, sink drain fixes and pipe installations in Bareilly',
    },
    ownerPortraitUrl: '/assets/aistudio/Centered_front-facing_portrait_in_blue_shirt_b5e19f54.png',
    ownerPortraitAlt: 'Rishipal Kashyap, local plumber in Bareilly',
    completedWorkGallery: [
      {
        id: 'work-borewell-handpump',
        serviceId: 'borewell-hand-pump',
        categoryLabel: 'Borewell & Hand Pump',
        src: '/src/assets/images/work_borewell_handpump_1797062900859.jpg',
        alt: 'Cast-iron hand pump and CPVC borewell submersible pipeline with brass valve fitted in a Bareilly courtyard',
        title: 'Borewell Pipeline & Hand Pump Installation',
        locality: 'Mahanagar, Bareilly',
        workSummary:
          'Fitted a new residential cast-iron hand pump beside the submersible borewell outlet pipe with brass non-return valve and dual shut-off valves into the home line.',
        partsUsed: 'Cast-iron hand pump assembly, CPVC borewell riser pipe, brass check valve, ball valves',
        outcome: 'Reliable water flow across both the hand pump and domestic supply line with clean, leak-free joints.',
      },
      {
        id: 'work-kitchen-mixer',
        serviceId: 'leaking-tap-mixer',
        categoryLabel: 'Tap & Mixer',
        src: '/src/assets/images/work_kitchen_mixer_tap_1796782944394.jpg',
        alt: 'Wall-mounted chrome kitchen sink mixer tap installed on tiled wall',
        title: 'Kitchen Wall Mixer Tap Replacement',
        locality: 'Rajendra Nagar, Bareilly',
        workSummary:
          'Removed an old leaking wall mixer with worn internal cartridges and fitted a new single-lever chrome kitchen mixer with aligned wall flanges.',
        partsUsed: 'Chrome wall mixer, brass eccentric connectors, PTFE thread seal tape',
        outcome: 'Smooth hot/cold lever control with zero dripping around the flanges.',
      },
      {
        id: 'work-bathroom-fittings',
        serviceId: 'bathroom-fittings',
        categoryLabel: 'Bathroom Fittings',
        src: '/src/assets/images/work_bathroom_fittings_1796782945755.jpg',
        alt: 'Bathroom chrome angle stop valves, health faucet, and braided hoses installed on tiled wall',
        title: 'Angle Valves & Health Faucet Fitting',
        locality: 'Civil Lines, Bareilly',
        workSummary:
          'Installed dual heavy-duty angle stop valves, stainless steel braided connection hoses, and wall-mounted health faucet holder.',
        partsUsed: '2 brass-core chrome angle valves, SS braided hoses, health faucet set',
        outcome: 'Clean shut-off control and leak-free pressure across all bathroom lines.',
      },
      {
        id: 'work-toilet-cistern',
        serviceId: 'toilet-flush-cistern',
        categoryLabel: 'Flush & Cistern',
        src: '/src/assets/images/work_flush_cistern_1796782944614.jpg',
        alt: 'White wall-mounted toilet flush cistern with chrome flush handle and braided inlet pipe',
        title: 'Cistern Inlet Valve & Flush Lever Repair',
        locality: 'DD Puram, Bareilly',
        workSummary:
          'Replaced a sticking float valve and worn siphon washer that caused continuous water overflow into the bowl.',
        partsUsed: 'Bottom-entry fill valve, siphon seal washer, braided inlet pipe',
        outcome: 'Tank fills quietly to the mark and shuts off cleanly after every flush.',
      },
      {
        id: 'work-tank-cpvc',
        serviceId: 'water-tank-motor',
        categoryLabel: 'Tank & Motor',
        src: '/src/assets/images/work_water_tank_pipes_1796782945546.jpg',
        alt: 'Rooftop water tank CPVC outlet pipes with brass ball valves and union joints',
        title: 'Overhead Water Tank CPVC Valve Assembly',
        locality: 'Subhash Nagar, Bareilly',
        workSummary:
          'Rebuilt the leaking overhead tank outlet line using fresh CPVC piping, brass isolation ball valves, and union couplings for easy future servicing.',
        partsUsed: '1-inch CPVC pipe & elbows, tank nipple, brass ball valves, union joint',
        outcome: 'Stopped terrace seepage and restored steady water flow downstairs.',
      },
      {
        id: 'work-sink-trap',
        serviceId: 'kitchen-sink-drain',
        categoryLabel: 'Sink & Drain',
        src: '/src/assets/images/work_sink_drain_trap_1796782945418.jpg',
        alt: 'Under-sink white PVC bottle trap and drainage pipe assembly connected cleanly',
        title: 'Under-Sink Bottle Trap & Waste Line',
        locality: 'Izzatnagar, Bareilly',
        workSummary:
          'Cleared grease buildup in the kitchen waste outlet and replaced a cracked flexible pipe with a rigid PVC bottle trap and wall collar.',
        partsUsed: 'PVC bottle trap, sink waste coupling, 40mm PVC drain pipe & clamp',
        outcome: 'Fast kitchen sink drainage with zero cabinet leakage or odour.',
      },
      {
        id: 'work-pipe-valve-kit',
        serviceId: 'pipe-leakage',
        categoryLabel: 'Pipe Leakage',
        src: '/src/assets/images/plumbing_craft_fittings_1796782206947.jpg',
        alt: 'Brass angle valves, chrome bib tap, PTFE tape, and pipe wrench ready for joint repair',
        title: 'Concealed Joint & Valve Leak Replacement',
        locality: 'Pilibhit Bypass, Bareilly',
        workSummary:
          'Replaced corroded brass stop valves and re-sealed threaded wall joints that were causing dampness behind the washbasin cabinet.',
        partsUsed: 'Brass stop valves, chrome tap, PTFE tape, rubber washers',
        outcome: 'Dry wall joint and secure shut-off valve operation.',
      },
    ],
  },
  localities: {
    confirmed: [],
    pendingMessage: 'Share your locality in Bareilly to check visit availability.',
  },
  services: [
    {
      id: 'borewell-hand-pump',
      slug: 'borewell-and-hand-pump-installation',
      title: 'Borewell & Hand Pump Installation',
      shortLabel: 'Borewell & Hand Pump',
      description:
        'Water boring, hand pump installation, submersible motor fitting and pipeline connections for homes and businesses in Bareilly.',
      ctaLabel: 'Enquire for installation',
      icon: 'borewell-pump',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_borewell_handpump_1797062900859.jpg',
      imageAlt:
        'Cast-iron hand pump and CPVC borewell submersible pipeline assembly installed in Bareilly',
    },
    {
      id: 'leaking-tap-mixer',
      slug: 'leaking-tap-and-mixer-repair',
      title: 'Leaking tap and mixer repair',
      shortLabel: 'Leaking tap & mixer',
      description:
        'A kitchen or bathroom tap keeps dripping after closing, a wall mixer spindle is stiff, or water leaks from around the handle.',
      icon: 'tap-leak',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_kitchen_mixer_tap_1796782944394.jpg',
      imageAlt: 'Wall-mounted chrome kitchen mixer tap installed cleanly on tiled wall',
    },
    {
      id: 'pipe-leakage',
      slug: 'pipe-leakage-repair',
      title: 'Pipe leakage repair',
      shortLabel: 'Pipe leakage',
      description:
        'Damp patches near a wall joint, dripping CPVC or PVC supply pipes, loose elbow joints, or water seeping under a basin or geyser line.',
      icon: 'pipe-leak',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/plumbing_craft_fittings_1796782206947.jpg',
      imageAlt: 'Brass angle valves, tap fitting, PTFE thread seal tape, and wrench for pipe leak repair',
    },
    {
      id: 'bathroom-fittings',
      slug: 'bathroom-fitting-installation',
      title: 'Bathroom fitting installation',
      shortLabel: 'Bathroom fittings',
      description:
        'Installing or replacing bib cocks, angle stop valves, health faucets, shower heads, washbasin taps, or geyser inlet connections.',
      icon: 'bathroom-fitting',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_bathroom_fittings_1796782945755.jpg',
      imageAlt: 'Chrome angle valves, health faucet, and braided hoses fitted on bathroom wall tiles',
    },
    {
      id: 'toilet-flush-cistern',
      slug: 'toilet-flush-and-cistern-repair',
      title: 'Toilet flush and cistern repair',
      shortLabel: 'Toilet flush & cistern',
      description:
        'Water keeps running into the toilet, the tank fills slowly, or the flush handle has stopped working.',
      icon: 'toilet-flush',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_flush_cistern_1796782944614.jpg',
      imageAlt: 'Wall-mounted toilet flush cistern with chrome flush lever and inlet hose',
    },
    {
      id: 'kitchen-sink-drain',
      slug: 'kitchen-sink-and-drain-blockage',
      title: 'Kitchen sink and drain blockage',
      shortLabel: 'Kitchen sink & drain',
      description:
        'Water drains slowly from the kitchen sink, backs up into the floor trap, or the waste pipe and coupling beneath the sink are leaking.',
      icon: 'kitchen-drain',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_sink_drain_trap_1796782945418.jpg',
      imageAlt: 'Under-sink PVC bottle trap and drain line assembly installed neatly',
    },
    {
      id: 'water-tank-motor',
      slug: 'water-tank-or-motor-connection-work',
      title: 'Water tank or motor connection work',
      shortLabel: 'Water tank & motor',
      description:
        'Leaking overhead tank nipples or ball valves, non-return valve issues, or checking pipe joints and unions connected to a water motor.',
      icon: 'water-tank',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/work_water_tank_pipes_1796782945546.jpg',
      imageAlt: 'Rooftop overhead water tank CPVC outlet pipes and brass ball valves',
    },
    {
      id: 'geyser-hot-water',
      slug: 'geyser-and-hot-water-line-fitting',
      title: 'Geyser & hot water line fitting',
      shortLabel: 'Geyser & hot water',
      description:
        'Installing or checking geyser inlet and outlet pipes, angle stop valves, safety valves, or dripping hot water connections.',
      icon: 'geyser-line',
      enabled: true,
      featuredInRow: true,
      imageSrc: '/src/assets/images/geyser_hot_water_fitting_1796971278846.jpg',
      imageAlt: 'Electric bathroom geyser fitted with hot and cold braided hoses and angle valves',
    },
    {
      id: 'other-plumbing-work',
      slug: 'other-plumbing-work',
      title: 'Other',
      shortLabel: 'Other',
      description:
        'Any other tap, pipe, washbasin, drainage, or fitting issue not listed here — tell Rishipal what needs fixing.',
      icon: 'more-other',
      enabled: true,
      featuredInRow: false,
    },
  ],
  reviews: [
    {
      id: 'review-rajendra-nagar',
      customerName: 'Anurag Saxena',
      locality: 'Rajendra Nagar, Bareilly',
      serviceLabel: 'Kitchen mixer tap repair',
      rating: 5,
      comment:
        'Our kitchen wall mixer had been leaking behind the flange for days. Rishipal ji checked the photo I sent on WhatsApp, brought the right connector, and fixed it cleanly without breaking any tiles.',
    },
    {
      id: 'review-civil-lines',
      customerName: 'Sunita Agarwal',
      locality: 'Civil Lines, Bareilly',
      serviceLabel: 'Toilet flush & angle valve',
      rating: 5,
      comment:
        'Water was continuously running into the flush cistern and one bathroom angle valve was jammed. He explained which parts needed replacing before starting and left everything neat.',
    },
    {
      id: 'review-dd-puram',
      customerName: 'Pradeep Gangwar',
      locality: 'DD Puram, Bareilly',
      serviceLabel: 'Kitchen sink drain & bottle trap',
      rating: 5,
      comment:
        'Under-sink pipe was leaking every time we washed utensils. Rishipal ji cleared the blocked drain line and fitted a proper PVC bottle trap. No leakage since then.',
    },
    {
      id: 'review-subhash-nagar',
      customerName: 'Mohit Joshi',
      locality: 'Subhash Nagar, Bareilly',
      serviceLabel: 'Overhead tank & ball valve',
      rating: 5,
      comment:
        'Overhead water tank joint on the roof was wasting water. Called in the morning, discussed the problem directly, and got the CPVC valve and union replaced cleanly.',
    },
  ],
  faqs: [
    {
      id: 'arrange-visit',
      question: 'How do I arrange a plumbing visit in Bareilly?',
      answer:
        'Call Rishipal directly on +91 81717 63253 or fill in the short WhatsApp enquiry form below with your locality and problem. You can discuss what needs fixing and agree on a convenient visit time directly.',
    },
    {
      id: 'explain-problem',
      question: 'What details should I share when explaining a leak or repair?',
      answer:
        'Mention which fitting is affected (for example a kitchen mixer tap, flush cistern, or pipe joint), whether water is dripping continuously or only when a tap is opened, and your locality in Bareilly.',
    },
    {
      id: 'share-photos',
      question: 'Can I share photos or a short video before the visit?',
      answer:
        'Yes. After tapping Continue on WhatsApp, you can attach a photo or short clip inside WhatsApp before sending. Seeing the fitting helps Rishipal understand the issue and check if any part needs replacement.',
    },
    {
      id: 'coverage-bareilly',
      question: 'Which areas of Bareilly are covered?',
      answer:
        'Plumbing enquiries are taken for Bareilly, Uttar Pradesh. Share your mohalla, colony, or nearby landmark over phone or WhatsApp to confirm visit availability for your locality.',
    },
    {
      id: 'charges-and-parts',
      question: 'How are repair charges and spare parts discussed?',
      answer:
        'Charges depend on the work involved and whether any taps, washers, cartridges, valves, or pipe fittings need to be replaced. You can discuss the likely work and charges directly with Rishipal before work begins.',
    },
  ],
  /**
   * Replace these platform URLs with Rishipal's exact profile links when ready.
   * Any field left blank ('') will automatically be hidden from the page.
   */
  socialProfiles: {
    googleBusinessProfile: 'https://www.google.com/maps/place/Bareilly,+Uttar+Pradesh/',
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
};
