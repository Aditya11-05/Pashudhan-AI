import React, { useState, useMemo } from "react";

import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";

import BreedTrendsChart from "./components/BreedTrendsChart";
import GeographicHeatMap from "./components/GeographicHeatMap";

import { diseases } from "../../data/diseases.js";
import DiseaseCard from "../../components/DiseaseCard";

import { ngoVetSupport } from "../../data/ngoVet.js";

/* ---------------------------------------------
   BREED DATA
---------------------------------------------- */
const breedTraits = [
  { id: 1, breed: "Alambadi", species: "Cattle", traits: ["Draught purpose", "Dark grey coat", "Agile"], avgMilk: "900 L", coat: "Dark Grey", origin: "Tamil Nadu" },
  { id: 2, breed: "Amrithmahal", species: "Cattle", traits: ["Draught breed", "Long horns", "Endurance"], avgMilk: "700 L", coat: "Grey-White", origin: "Karnataka" },
  { id: 3, breed: "Ayrshire", species: "Cattle", traits: ["High milk solids", "Strong udder", "Grazing ability"], avgMilk: "7,000 L", coat: "Red & White", origin: "Scotland" },
  { id: 4, breed: "Banni", species: "Cattle", traits: ["Drought tolerant", "High fat milk", "Pastoral breed"], avgMilk: "2,200 L", coat: "White/Grey", origin: "Kachchh" },
];

/* ---------------------------------------------
   MAIN COMPONENT
---------------------------------------------- */
const CattleTraitExplorer = () => {
  const [selectedFarm, setSelectedFarm] = useState("main-farm");
  const [selectedPeriod, setSelectedPeriod] = useState("current-season");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return breedTraits;

    return breedTraits.filter(
      (b) =>
        b.breed.toLowerCase().includes(q) ||
        b.species.toLowerCase().includes(q) ||
        b.traits.some((t) => t.toLowerCase().includes(q))
    );
  }, [search]);

  /* ---------------------------------------------
      DISEASE SEARCH + FILTER
  ---------------------------------------------- */
  const [diseaseSearch, setDiseaseSearch] = useState("");

  const filteredDiseases = useMemo(() => {
    const q = diseaseSearch.trim().toLowerCase();
    if (!q) return diseases;

    return diseases.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.risk.toLowerCase().includes(q) ||
        d.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        (d.treatment && d.treatment.toLowerCase().includes(q)) ||
        (d.transmission && d.transmission.toLowerCase().includes(q))
    );
  }, [diseaseSearch]);

  const farmOptions = [
    { value: "main-farm", label: "Main Farm – Riverside Ranch" },
    { value: "north-farm", label: "North Farm – Highland Meadows" },
    { value: "south-farm", label: "South Farm – Valley View" },
  ];

  const periodOptions = [
    { value: "current-season", label: "Current Season (Fall 2024)" },
    { value: "last-season", label: "Last Season (Summer 2024)" },
    { value: "year-to-date", label: "Year to Date (2024)" },
    { value: "last-year", label: "Last Year (2023)" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">

          {/* TITLE SECTION */}
          <div className="flex flex-col lg:flex-row lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Cattle & Buffalo Trait Explorer
              </h1>
              <p className="text-muted-foreground">
                Discover key characteristics and insights for every breed
              </p>
            </div>

            <div className="flex gap-4 mt-4 lg:mt-0">
              <Select value={selectedFarm} options={farmOptions} onChange={setSelectedFarm} />
              <Select value={selectedPeriod} options={periodOptions} onChange={setSelectedPeriod} />
            </div>
          </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search breed, species, or trait…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg p-3 mb-8"
          />

          {/* BREED CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
            {filtered.map((b) => (
              <div key={b.id} className="bg-white border rounded-xl p-5 shadow">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold">{b.breed}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{b.species}</span>
                </div>

                <p className="text-sm mb-1"><strong>Origin:</strong> {b.origin}</p>
                <p className="text-sm mb-1"><strong>Avg Milk:</strong> {b.avgMilk}</p>
                <p className="text-sm mb-2"><strong>Coat:</strong> {b.coat}</p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {b.traits.map((t) => (
                    <span key={t} className="text-xs bg-border px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* DISEASE EXPLORER */}
          <h2 className="text-3xl font-bold mb-4">Disease Explorer</h2>
          <p className="text-muted-foreground mb-6">
            Learn about cattle diseases, symptoms, and preventive measures.
          </p>

          {/* 🔍 Disease Search Bar */}
          <input
            type="text"
            placeholder="Search disease, category, symptoms, risk…"
            value={diseaseSearch}
            onChange={(e) => setDiseaseSearch(e.target.value)}
            className="w-full border rounded-lg p-3 mb-8"
          />

          {/* FILTERED DISEASE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredDiseases.map((d) => (
              <DiseaseCard key={d.id} disease={d} />
            ))}
          </div>

          {/* NGO & VET SUPPORT */}
          <h2 className="text-3xl font-bold mb-4">NGO & Veterinary Support</h2>
          <p className="text-muted-foreground mb-6">
            Trusted organizations offering rescue, emergency care, and livestock services.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mb-12">
            {ngoVetSupport.map((item) => (
              <div key={item.id} className="bg-white border rounded-xl p-5 shadow hover:shadow-lg transition">

                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">{item.type}</span>
                </div>

                {item.emergency && (
                  <div className="mb-2">
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                      🚨 24/7 Emergency Support
                    </span>
                  </div>
                )}

                <p className="text-sm text-muted-foreground mb-1">
                  Services: {item.services.join(", ")}
                </p>

                <p className="text-sm mb-1">
                  Contact: <strong>{item.contact}</strong>
                </p>

                <a
                  href={`tel:${item.contact.replace(/\s+/g, "")}`}
                  className="inline-block bg-red-500 text-white text-sm px-3 py-1 rounded-lg mt-2 hover:bg-red-600"
                >
                  📞 Call Now
                </a>

                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm underline mt-2 inline-block"
                >
                  Visit Website →
                </a>
              </div>
            ))}
          </div>

          {/* CHARTS */}
          <BreedTrendsChart />
          <GeographicHeatMap />

        </div>
      </main>
    </div>
  );
};

export default CattleTraitExplorer;
