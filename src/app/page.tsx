"use client";

import { useState, useRef } from "react";
import type { Trip } from "@/lib/types";
import { TripGenerator } from "@/components/TripGenerator";
import { TripView } from "@/components/TripView";
import { Pricing } from "@/components/Pricing";

// Sample trip to show on first load (the Aragón data we researched)
const SAMPLE_TRIP: Trip = {
  title: "Aragón's Hidden Churches & Forgotten Villages",
  region: "Aragón, Spain",
  narrative:
    "A route through the silent Pyrenean foothills where 11th-century cathedrals hide in villages of fifty souls, where monasteries grow from living rock, and where every crumbling tower whispers of Moorish sieges and medieval kings.",
  places: [
    {
      name: "Roda de Isábena",
      location: "Ribagorza, Huesca",
      category: "church",
      hook: "Spain's smallest village with a cathedral — just 50 residents guarding a 1,000-year-old secret.",
      description:
        "The cathedral of San Vicente, begun in 1010 AD in Lombard Romanesque style, is the oldest in all of Aragón. Its tiny, austere cloister feels like stepping into a monk's private meditation garden. The old refectory is now a restaurant where you can eat beneath vaulted ceilings.",
      tips: "Stay at the Hospedería inside the cathedral complex itself. Most visitors come for an hour — staying overnight means you'll have the cloister to yourself at dawn.",
      quirkFactor: 5,
      searchQuery: "Roda de Isábena cathedral Aragón",
    },
    {
      name: "Santa María de Obarra",
      location: "Obarra Gorge, Ribagorza",
      category: "church",
      hook: "A Romanesque monastery nestled at the bottom of a ravine, so hidden it feels like discovering a lost civilization.",
      description:
        "Where the valley narrows into the Obarra gorge, this Lombard Romanesque monastery appears like a mirage between cliff walls. Built in the 11th century, it became the spiritual heart of the County of Ribagorza. Inside, a Visigothic-style baptismal font hints at even older origins.",
      tips: "Go early morning when mist fills the gorge — the monastery appears and disappears like a ghost. Bring a flashlight to examine the interior details.",
      quirkFactor: 5,
      searchQuery: "Monasterio Santa María Obarra Huesca",
    },
    {
      name: "Agüero & Santiago Church",
      location: "Agüero, Huesca",
      category: "church",
      hook: "A half-finished 12th-century church with carvings so wild they'd make a Gothic cathedral jealous — abandoned mid-construction in the middle of nowhere.",
      description:
        "The unfinished Romanesque church of Santiago sits just outside this tiny village, backed by the dramatic Mallos de Agüero rock formations. Its carved capitals are considered among the finest Romanesque sculpture in Spain — fantastical beasts and mysterious figures frozen in stone 900 years ago.",
      tips: "The church is a 15-minute walk from the village. The Mallos de Agüero rock spires behind it are spectacular even for non-climbers.",
      quirkFactor: 4,
      searchQuery: "Iglesia Santiago Agüero Romanesque Huesca",
    },
    {
      name: "San Juan de la Peña",
      location: "Santa Cruz de la Serós, Huesca",
      category: "monument",
      hook: "A monastery carved into the belly of an enormous cliff — where Aragonese kings were buried inside the mountain.",
      description:
        "This Romanesque abbey from the 11th century is nestled beneath an immense overhanging rock that serves as its roof. The cloister capitals depict Genesis and the life of Christ with a rawness that feels startlingly modern. Legend says the Holy Grail was kept here before being moved to Valencia.",
      tips: "Visit the old monastery (under the rock), not just the newer baroque building uphill. The surrounding natural park has excellent short hikes.",
      quirkFactor: 5,
      searchQuery: "Monasterio San Juan de la Peña Huesca",
    },
    {
      name: "Anento",
      location: "Campo de Daroca, Zaragoza",
      category: "village",
      hook: "A medieval time capsule where an emerald waterfall of moss flows year-round down a living cliff face.",
      description:
        "The real magic is Aguallueve — a rocky wall entirely covered in emerald moss with countless thin streams of water trickling down year-round. The 13th-century church of San Blas hides one of Aragón's most significant Gothic altarpieces, still in its original location after 500 years.",
      tips: "Every July, Medieval Days bring costume reenactments. The Aguallueve trail takes less than an hour and is family-friendly.",
      quirkFactor: 5,
      searchQuery: "Anento pueblo Aguallueve Zaragoza",
    },
    {
      name: "Loarre Castle",
      location: "Loarre, Huesca",
      category: "castle",
      hook: "Europe's best-preserved Romanesque fortress, where Orlando Bloom rode his horse up the steps in Kingdom of Heaven.",
      description:
        "Built in 1085, this citadel stands on a rocky hill overlooking the vast Hoya de Huesca plain. It served both as a military fortress against the Moors and later as an Augustinian monastery. The Romanesque chapel inside has carved capitals of extraordinary quality.",
      tips: "Go late afternoon when tour groups have left and golden light hits the stone. The almond orchards on the drive up bloom spectacularly in February.",
      quirkFactor: 3,
      searchQuery: "Castillo de Loarre Huesca",
    },
    {
      name: "Alquézar",
      location: "Sierra de Guara, Huesca",
      category: "village",
      hook: "A village where medieval doors still have animal hooves nailed above them to ward off witches.",
      description:
        "Perched above the Río Vero canyon, Alquézar's streets hide massive wooden doors with animal hooves nailed on them — medieval residents believed they repelled witches. The Collegiate Church crowns the village with Romanesque cloisters offering dizzying views into the gorge.",
      tips: "Visit Panaderia O'Forno for dobladillo pastry. At Apartamentos El Pozo, a 15th-century Jewish mikveh was discovered in the basement — visible through a glass floor.",
      quirkFactor: 4,
      searchQuery: "Alquézar pueblo medieval Huesca",
    },
    {
      name: "Castle of Peracense",
      location: "Peracense, Teruel",
      category: "castle",
      hook: "A fortress literally growing from red sandstone cliffs — so camouflaged the mountain seems to have decided to become a castle.",
      description:
        "Built directly into red sandstone cliffs that make it nearly invisible from a distance. Three defensive enclosures blend so seamlessly with the rock that it's hard to tell where nature ends and construction begins. One of Spain's most stunning yet least-visited castles.",
      tips: "Visit at sunset when the entire castle and cliff glow crimson. The surrounding red sandstone landscape is otherworldly.",
      quirkFactor: 5,
      searchQuery: "Castillo Peracense Teruel Aragón",
    },
    {
      name: "Sos del Rey Católico",
      location: "Cinco Villas, Zaragoza",
      category: "village",
      hook: "Birthplace of the king who accidentally created Spain and funded Columbus — now a beautifully desolate labyrinth.",
      description:
        "Ferdinand II of Aragón, who married Isabella of Castile and reshaped world history, was born here. Today Sos is a labyrinth of medieval streets and small churches. In the early afternoon it becomes completely empty.",
      tips: "Stay at the Parador de Sos del Rey (featured in The Trip to Spain). The porticoed streets are best explored in the golden hour before dinner.",
      quirkFactor: 3,
      searchQuery: "Sos del Rey Católico Zaragoza medieval",
    },
    {
      name: "Serrablo Romanesque Route",
      location: "Lárrede & Oliván, Huesca",
      category: "church",
      hook: "A chain of tiny 10th-century Mozarabic churches scattered through a valley — an architectural style found nowhere else on Earth.",
      description:
        "The Ruta de Serrablo connects a dozen small churches built in a unique Mozarabic-Romanesque style found only in this valley. Simple stone buildings with horseshoe arches showing Islamic influence on Christian architecture, many sitting completely alone in fields.",
      tips: "Pick up a route map at the tourism office in Sabiñánigo. San Pedro de Lárrede is the most accessible starting point.",
      quirkFactor: 5,
      searchQuery: "Ruta Serrablo iglesias mozárabes Huesca",
    },
  ],
};

export default function Home() {
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);
  const [showSample, setShowSample] = useState(true);
  const [tripsGenerated, setTripsGenerated] = useState(0);
  const [showPricing, setShowPricing] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const FREE_LIMIT = 2;

  const handleTripGenerated = (trip: Trip) => {
    setCurrentTrip(trip);
    setShowSample(false);
    setTripsGenerated((t) => t + 1);
    setShowGenerator(false);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);
  };

  const handleNewTrip = () => {
    // TODO: Check against Supabase user profile for real usage limits
    if (tripsGenerated >= FREE_LIMIT) {
      setShowPricing(true);
      return;
    }
    setShowGenerator(true);
    setCurrentTrip(null);
    setShowSample(false);
  };

  const displayTrip = currentTrip || (showSample ? SAMPLE_TRIP : null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="pt-12 pb-8 px-5 max-w-4xl mx-auto text-center">
        <p className="font-mono text-[9px] tracking-[4px] uppercase text-parchment-500 mb-3">
          The Serendipity Engine
        </p>
        <h1 className="font-serif text-[clamp(32px,5.5vw,52px)] font-light leading-[1.15] tracking-tight">
          Wander
          <span className="font-bold italic">Weird</span>
        </h1>
        <div className="section-divider my-4" />
        <p className="font-serif text-[17px] text-parchment-500 italic leading-relaxed max-w-md mx-auto">
          Discover quirky, forgotten, and wonderful places
          that guidebooks overlook
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-16">
        {/* Generator Toggle */}
        {!showGenerator && displayTrip && (
          <div className="text-center mb-6">
            <button onClick={handleNewTrip} className="btn-secondary">
              ✦ Generate a New Trip
            </button>
          </div>
        )}

        {/* Trip Generator Form */}
        {showGenerator && (
          <section className="mb-12">
            <TripGenerator onTripGenerated={handleTripGenerated} />
          </section>
        )}

        {/* Trip Display */}
        {displayTrip && (
          <section ref={resultsRef}>
            {showSample && (
              <div className="text-center mb-6 py-3 bg-parchment-200/50 border border-dashed border-parchment-300">
                <p className="font-mono text-[10px] text-parchment-500 tracking-wider">
                  ✦ SAMPLE ITINERARY — 
                  <button
                    onClick={handleNewTrip}
                    className="underline cursor-pointer hover:text-parchment-700 ml-1"
                  >
                    Generate your own trip
                  </button>
                </p>
              </div>
            )}
            <TripView trip={displayTrip} />
          </section>
        )}

        {/* Generate another */}
        {displayTrip && !showGenerator && (
          <div className="mt-12 py-8 border-t border-dashed border-parchment-300 text-center">
            <p className="font-serif text-lg text-parchment-600 italic mb-4">
              Want to explore a different region?
            </p>
            <button onClick={handleNewTrip} className="btn-primary">
              Generate Another Trip
            </button>
            {tripsGenerated > 0 && (
              <p className="font-mono text-[9px] text-parchment-300 mt-3 tracking-wide">
                {FREE_LIMIT - tripsGenerated > 0
                  ? `${FREE_LIMIT - tripsGenerated} FREE TRIPS REMAINING`
                  : "FREE TRIPS USED"}
              </p>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-parchment-300 text-center">
          <p className="font-mono text-[9px] text-parchment-300 tracking-wide leading-loose">
            WANDERWEIRD · AI-RESEARCHED ROAD TRIPS FOR THE CURIOUS
            <br />
            ALL PLACES ARE REAL · VERIFY DETAILS BEFORE VISITING
          </p>
        </footer>
      </main>

      {/* Pricing Modal */}
      {showPricing && <Pricing onClose={() => setShowPricing(false)} />}
    </div>
  );
}
