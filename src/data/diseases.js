export const diseases = [
  /* ---------------------------------------------------
     Existing Diseases (Your Original 4)
  ----------------------------------------------------*/
  {
    id: 1,
    name: "Foot and Mouth Disease",
    category: "Viral",
    risk: "High",
    symptoms: ["Fever", "Mouth blisters", "Lameness"],
    prevention: "Vaccination, sanitation",
    transmission: "Direct contact, contaminated feed",
    treatment: "Supportive care, anti-inflammatory medication"
  },
  {
    id: 2,
    name: "Mastitis",
    category: "Bacterial",
    risk: "Medium",
    symptoms: ["Swollen udder", "Hardness", "Pain"],
    prevention: "Clean milking practices",
    transmission: "Dirty milking equipment, udder injuries",
    treatment: "Antibiotics, warm compress, proper milking routine"
  },
  {
    id: 3,
    name: "Bloat",
    category: "Digestive",
    risk: "High",
    symptoms: ["Swollen abdomen", "Discomfort"],
    prevention: "Slow diet change",
    transmission: "Sudden diet changes, high-grain feeding",
    treatment: "Stomach tube, anti-foaming agents"
  },
  {
    id: 4,
    name: "Brucellosis",
    category: "Bacterial",
    risk: "Very High",
    symptoms: ["Abortions", "Weak calves"],
    prevention: "Vaccination, herd testing",
    transmission: "Contaminated birthing fluids",
    treatment: "No cure — control through vaccination"
  },

  /* ---------------------------------------------------
     NEW DISEASES (10 Added)
  ----------------------------------------------------*/

  {
    id: 5,
    name: "Black Quarter (BQ)",
    category: "Bacterial",
    risk: "Very High",
    symptoms: ["High fever", "Lameness", "Swelling in hind legs"],
    prevention: "Annual vaccination, hygiene",
    transmission: "Soil contamination (Clostridium spores)",
    treatment: "High-dose antibiotics (penicillin)"
  },

  {
    id: 6,
    name: "Haemorrhagic Septicemia (HS)",
    category: "Bacterial",
    risk: "High",
    symptoms: ["Fever", "Swelling in throat region", "Respiratory distress"],
    prevention: "Vaccination before monsoon",
    transmission: "Water contamination",
    treatment: "Antibiotics, anti-inflammatory medicine"
  },

  {
    id: 7,
    name: "Theileriosis",
    category: "Parasitic",
    risk: "Medium",
    symptoms: ["Fever", "Weight loss", "Labored breathing"],
    prevention: "Tick control",
    transmission: "Ticks (Theileria parasite)",
    treatment: "Buparvaquone (specific anti-theilerial drug)"
  },

  {
    id: 8,
    name: "Trypanosomiasis (Surra)",
    category: "Parasitic",
    risk: "Medium",
    symptoms: ["Weight loss", "Fever", "Anemia", "Weakness"],
    prevention: "Insect control",
    transmission: "Biting flies",
    treatment: "Trypanocidal drugs (Quinapyramine)"
  },

  {
    id: 9,
    name: "Johne’s Disease",
    category: "Bacterial",
    risk: "High",
    symptoms: ["Chronic diarrhea", "Weight loss"],
    prevention: "Hygiene, culling infected cattle",
    transmission: "Contaminated milk, feces",
    treatment: "No effective cure — herd management"
  },

  {
    id: 10,
    name: "Anthrax",
    category: "Bacterial",
    risk: "Very High",
    symptoms: ["Sudden death", "Bleeding from natural openings"],
    prevention: "Annual vaccination",
    transmission: "Soil bacteria (Bacillus anthracis)",
    treatment: "Immediate antibiotics (if detected early)"
  },

  {
    id: 11,
    name: "Lumpy Skin Disease (LSD)",
    category: "Viral",
    risk: "High",
    symptoms: ["Skin nodules", "Fever", "Milk drop"],
    prevention: "LSD vaccination",
    transmission: "Mosquitoes, flies, ticks",
    treatment: "Antibiotics for secondary infection, pain relief"
  },

  {
    id: 12,
    name: "Milk Fever (Hypocalcemia)",
    category: "Metabolic",
    risk: "Medium",
    symptoms: ["Muscle tremors", "Weakness", "Low appetite"],
    prevention: "Balanced mineral diet",
    transmission: "Not contagious (nutritional issue)",
    treatment: "Calcium IV injection"
  },

  {
    id: 13,
    name: "Pinkeye (Keratoconjunctivitis)",
    category: "Bacterial",
    risk: "Low",
    symptoms: ["Eye swelling", "Tearing", "Cloudy cornea"],
    prevention: "Fly control, sanitation",
    transmission: "Flies, contaminated feeders",
    treatment: "Antibiotic eye ointment"
  },

  {
    id: 14,
    name: "Rabies",
    category: "Viral",
    risk: "Very High",
    symptoms: ["Aggression", "Drooling", "Paralysis"],
    prevention: "Vaccination",
    transmission: "Bite from infected animals",
    treatment: "No cure — fatal once symptoms appear"
  }
];
