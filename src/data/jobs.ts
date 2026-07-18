import { Job } from "../types";

export const jobs: Job[] = [
  {
    id: "warehouse-associate",
    title: "Warehouse Logistics Associate",
    category: "Warehouse",
    location: "Warsaw, Poland / Hamburg, Germany",
    salary: "€1,600 - €2,200 / month",
    experience: "No previous experience required (On-site training provided)",
    accommodation: "Fully provided (Premium shared worker residence, utilities included)",
    transportation: "Provided (Daily shuttle bus between residence and facility)",
    insurance: "Comprehensive state medical insurance coverage included",
    visaSponsorship: true,
    description: "Vetted logistics centers are seeking diligent personnel to assist with order sorting, scan gun inventory management, package labeling, and light forklift operation.",
    benefits: [
      "Overtime bonuses (+50% rate on weekends)",
      "Provided workwear and safety boots",
      "Subsidized hot canteen meals on shift",
      "Paid annual leave (20 days per year)"
    ],
    requirements: [
      "Ability to stand, bend, and lift packages up to 15kg",
      "Basic conversational English or Polish is an advantage",
      "Clean criminal background check"
    ]
  },
  {
    id: "factory-technician",
    title: "Food Packaging & Quality Technician",
    category: "Factory",
    location: "Zagreb, Croatia / Pilsen, Czech Republic",
    salary: "€1,500 - €2,100 / month",
    experience: "Minimum 6 months in production environments preferred",
    accommodation: "Fully provided (Shared double rooms in secure staff quarters)",
    transportation: "Provided (Shuttle from facility quarters)",
    insurance: "Full national health insurance and occupational hazard coverage",
    visaSponsorship: true,
    description: "Join leading food production complexes. Responsibilities include sorting, monitoring conveyor packaging lines, conducting basic quality inspections, and cleaning workstations.",
    benefits: [
      "Annual shift performance bonuses",
      "Free premium on-site health checkups",
      "Paid sick leave and vacation benefits",
      "Pathways to line supervisor promotions"
    ],
    requirements: [
      "Valid sanitary/health card (Bridge Immigration handles visa-linked health tests)",
      "High level of cleanliness and personal hygiene",
      "Willingness to work in rotating shifts"
    ]
  },
  {
    id: "hotel-receptionist",
    title: "Luxury Hotel Guest Relations Representative",
    category: "Hotel",
    location: "Vienna, Austria / Valetta, Malta",
    salary: "€2,100 - €2,700 / month",
    experience: "1+ Years in hospitality or customer relations",
    accommodation: "Co-paid (Comfortable hotel staff apartments at highly reduced €150/mo fee)",
    transportation: "Walking distance (Residences located adjacent to resort areas)",
    insurance: "All-inclusive standard national health insurance coverage",
    visaSponsorship: true,
    description: "Four and five-star European hotels are recruiting front-desk agents, guest coordinators, and night receptionists to manage check-ins, reservations, and localized concierge tasks.",
    benefits: [
      "Daily duty meals prepared by executive chefs",
      "Provided luxury uniforms with dry-cleaning services",
      "Lucrative performance tips and seasonal bonuses",
      "Free language-immersion courses on site"
    ],
    requirements: [
      "Fluent English language skills; conversational German or French is a plus",
      "Excellent communication skills and welcoming posture",
      "Familiarity with digital booking systems"
    ]
  },
  {
    id: "restaurant-chef",
    title: "Specialty Commis Chef / Kitchen Associate",
    category: "Restaurant",
    location: "Lisbon, Portugal / Barcelona, Spain",
    salary: "€1,800 - €2,400 / month",
    experience: "1-2 Years of commercial kitchen or catering experience",
    accommodation: "Co-paid (Subsidized townhouses, €200/mo including high-speed internet)",
    transportation: "Monthly public transit pass fully paid by the restaurant",
    insurance: "Full national medical insurance and work accident policy",
    visaSponsorship: true,
    description: "Dynamic metropolitan culinary spaces require Commis Chefs and experienced kitchen assistants to handle food preparation, plating, stock management, and sanitary compliance.",
    benefits: [
      "Equal share of restaurant service tips (average +€300/mo)",
      "Flexible 5-day shift structures with paid overtime",
      "Career growth options to Sous Chef",
      "Discounts at partner national restaurant chains"
    ],
    requirements: [
      "Culinary diploma or professional commercial training equivalent",
      "Strong understanding of food safety guidelines (HACCP)",
      "Able to execute tasks quickly under high-pressure services"
    ]
  },
  {
    id: "construction-carpenter",
    title: "Skilled Structural Carpenter & Formworker",
    category: "Construction",
    location: "Munich, Germany / Gothenburg, Sweden",
    salary: "€2,800 - €3,800 / month",
    experience: "2+ Years in construction, carpentry, or civil concrete formwork",
    accommodation: "Fully provided (Premium double-occupancy flats, utilities included)",
    transportation: "Provided (Company vans traveling to active building zones)",
    insurance: "Comprehensive private accident and health insurance",
    visaSponsorship: true,
    description: "Reputable European infrastructure groups are hiring professional carpenters, steel fixers, and formwork experts for commercial building developments.",
    benefits: [
      "Highly competitive wages matching strict collective union rates",
      "All heavy tools, safety harnesses, and professional winter gear provided",
      "Annual winter weather shutdown paid stipends",
      "Paid flight ticket to home country once per year"
    ],
    requirements: [
      "Proven carpentry certification or vocational diploma",
      "Adherence to strict European workplace safety practices",
      "Able to interpret building blueprints and plan sheets"
    ]
  },
  {
    id: "agriculture-worker",
    title: "Automated Greenhouse & Harvest Specialist",
    category: "Agriculture",
    location: "Westland, Netherlands / Almeria, Spain",
    salary: "€1,800 - €2,300 / month",
    experience: "No previous experience required",
    accommodation: "Fully provided (Modern farm cottages with kitchen and facilities)",
    transportation: "Provided (On-site bicycle and farm-resort shuttle)",
    insurance: "Standard national agricultural worker medical plan",
    visaSponsorship: true,
    description: "Highly sophisticated indoor glasshouses and farms seek picking, sorting, crop-care, and automated monitoring assistants for organic produce sectors.",
    benefits: [
      "Paid over-quota harvest performance cash bonuses",
      "Free organic fresh produce allocations weekly",
      "Clean, climate-controlled indoor working conditions",
      "Sabbatical flight travel options"
    ],
    requirements: [
      "Physical capability to walk and perform active harvesting tasks",
      "Non-allergic to greenhouse environments, plants, or pollen",
      "Basic English or Spanish is an asset"
    ]
  },
  {
    id: "healthcare-nurse",
    title: "Registered Clinical Nurse (Sponsorship Path)",
    category: "Healthcare",
    location: "Helsinki, Finland / Frankfurt, Germany",
    salary: "€3,600 - €4,600 / month",
    experience: "1+ Years nursing experience with active degree",
    accommodation: "Co-paid (Subsidized healthcare staff apartments, €300/mo)",
    transportation: "Monthly hospital-sponsored public transport pass",
    insurance: "All-inclusive premium national public and private clinical coverage",
    visaSponsorship: true,
    description: "Leading European hospitals and clinical campuses are hiring qualified nurses. Bridge Immigration provides complete credential recognition, translation, and language lessons.",
    benefits: [
      "Complete payment of national qualification equivalency exams",
      "Exceptional night shift and holiday pay differentials (+30% to +50%)",
      "Generous pension contributions and child allowance plans",
      "28 days of paid annual vacation"
    ],
    requirements: [
      "Bachelor of Science in Nursing (BSN) or equivalent registration",
      "Commitment to complete language training (A2 to B2 level in local tongue)",
      "Compassionate, client-centered care approach"
    ]
  },
  {
    id: "elderly-caregiver",
    title: "Compassionate Elder Caregiver & Assistant",
    category: "Caregiver",
    location: "Bratislava, Slovakia / Lyon, France",
    salary: "€1,900 - €2,500 / month",
    experience: "Minimum 6 months in home care, elderly assistance, or clinic support",
    accommodation: "Fully provided (Private suite inside private care facility or guest cottage)",
    transportation: "Provided or public pass fully funded by the company",
    insurance: "Full health, dental, and liability protection insurance",
    visaSponsorship: true,
    description: "Dedicated residential elder facilities are selecting empathetic care assistants to support seniors with daily hygiene, meals, light activities, and companionship.",
    benefits: [
      "Warm, supportive, family-like working environment",
      "Full ongoing training in geriatric support and first-aid",
      "Provided meals during duty hours",
      "Paid holiday leaves"
    ],
    requirements: [
      "First Aid or Basic Care Assistant certificate is highly preferred",
      "Empathy, patience, and strong communication skills",
      "Clean driving license is a strong advantage"
    ]
  },
  {
    id: "sanitation-cleaner",
    title: "Commercial & Industrial Facility Cleaner",
    category: "Cleaner",
    location: "Oslo, Norway / Copenhagen, Denmark",
    salary: "€2,200 - €2,800 / month",
    experience: "No previous experience required",
    accommodation: "Fully provided (Quality company-managed worker apartments)",
    transportation: "Provided (Team transport vehicles provided for site transits)",
    insurance: "Comprehensive Scandinavian state healthcare and injury protection",
    visaSponsorship: true,
    description: "Sovereign office plazas, industrial structures, and airport terminals seek sanitation professionals to perform floor polishing, deep cleaning, and trash management.",
    benefits: [
      "High Scandinavian standard base salaries with weekend shift premiums",
      "All uniform, protective boots, and top-tier breathing masks supplied",
      "Paid holidays and direct bank transfers",
      "Language learning support programs"
    ],
    requirements: [
      "Dependable, detail-oriented work ethic",
      "Good physical stamina for extensive movement",
      "Ability to handle modern industrial cleaning machines (training provided)"
    ]
  },
  {
    id: "product-packager",
    title: "Cosmetics & Goods Packaging Associate",
    category: "Packaging",
    location: "Tallinn, Estonia / Riga, Latvia",
    salary: "€1,500 - €1,900 / month",
    experience: "No previous experience required",
    accommodation: "Fully provided (Clean double rooms in modern worker residences)",
    transportation: "Provided (Daily shuttle bus to packaging centers)",
    insurance: "Full Baltic regional health plan coverage",
    visaSponsorship: true,
    description: "Hiring warehouse packaging operatives for high-end cosmetics, pharmaceutical goods, and e-commerce retail shipments. Light packaging, labeling, and boxing.",
    benefits: [
      "Extremely clean, modern, ambient workspaces",
      "Ergonomic seating and healthy workspace facilities",
      "Subsidized meal coupons",
      "Annual return travel bonuses"
    ],
    requirements: [
      "Excellent manual dexterity and focus on fine-detail sorting",
      "Punctuality and high team cooperation",
      "Ability to read product numbers and print barcodes"
    ]
  },
  {
    id: "logistics-operator",
    title: "Logistics Operations Assistant",
    category: "Logistics",
    location: "Rotterdam, Netherlands / Antwerp, Belgium",
    salary: "€2,000 - €2,600 / month",
    experience: "1+ Years experience in logistics office or inventory control",
    accommodation: "Co-paid (Subsidized residential suites, €250/mo including utilities)",
    transportation: "Public transit card with 100% employer reimbursement",
    insurance: "Premium national health insurance policy",
    visaSponsorship: true,
    description: "Support sea and land shipping terminals. Manage manifest documentation, check cargo lists, direct incoming truck dispatches, and coordinate dock teams.",
    benefits: [
      "Excellent integration into global supply chain giants",
      "Dynamic, international English-speaking environments",
      "Thorough training on ERP logistics software (SAP / Oracle)",
      "Paid vacation and child benefits"
    ],
    requirements: [
      "Strong computer literacy (MS Excel and email systems)",
      "Good conversational English; Dutch or German is helpful",
      "Degree or diploma in Business, Logistics, or equivalent"
    ]
  },
  {
    id: "heavy-driver",
    title: "Schengen Long-Haul Truck Driver (CE Class)",
    category: "Driver",
    location: "Berlin, Germany / Poznan, Poland",
    salary: "€2,900 - €4,200 / month",
    experience: "1+ Years driving commercial heavy heavy-duty semi-trailers",
    accommodation: "Fully provided (High-tech sleeper cabins on route / company transit hubs)",
    transportation: "Sovereign trucks provided (Fuel, highway tolls, maintenance 100% paid)",
    insurance: "All-inclusive premium EU driver health, life, and accident coverage",
    visaSponsorship: true,
    description: "Major transport and freight carriers are recruiting class C+E drivers for dry-van, refrigerated, and cargo distribution routes throughout Schengen networks.",
    benefits: [
      "Highly lucrative driver bonuses for timely, safe deliveries",
      "Modern fleet of premium trucks (Scania, Volvo, MAN - all under 3 years old)",
      "Strict compliance with legal rest hours (uncompromised safety standards)",
      "Paid flights for annual vacation breaks"
    ],
    requirements: [
      "Valid heavy-duty driver license (CE Class equivalent)",
      "Valid Digital Tachograph Driver Card",
      "Clean driving record and basic route map understanding"
    ]
  }
];
