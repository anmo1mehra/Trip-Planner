"use client";

import { FormEvent, useState } from "react";
import CityBackground from "@/components/CityBackground";
import { getCityVisual } from "@/data/cityVisuals";

const INDIAN_CITIES = [
  { name: "Jaipur", emoji: "🏰" },
  { name: "Goa", emoji: "🏖️" },
  { name: "Mumbai", emoji: "🌆" },
  { name: "Delhi", emoji: "🕌" },
  { name: "Bangalore", emoji: "🌳" },
  { name: "Udaipur", emoji: "🛶" },
  { name: "Kerala (Munnar)", emoji: "🍃" },
  { name: "Varanasi", emoji: "🪔" },
  { name: "Rishikesh", emoji: "🧘" },
  { name: "Shimla", emoji: "🏔️" },
];

const FEATURES = [
  { icon: "🍛", label: "Local food spots" },
  { icon: "💎", label: "Hidden gems" },
  { icon: "🛺", label: "Transport tips" },
  { icon: "💰", label: "Budget breakdown" },
];

function formatMarkdown(text: string): string {
  return text
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h2>$1</h2>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, (list) => `<ul>${list}</ul>`)
    .replace(/^\|(.+)\|$/gm, (match) => {
      if (match.includes("---")) return "";
      const cells = match
        .split("|")
        .filter(Boolean)
        .map((c) => `<td>${c.trim()}</td>`)
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .replace(/(<tr>.*<\/tr>\n?)+/g, (table) => `<table>${table}</table>`)
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br />");
}

function formatBudget(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function TripPlanner() {
  const [city, setCity] = useState("");
  const [customCity, setCustomCity] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(15000);
  const [itinerary, setItinerary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedCity = city === "custom" ? customCity : city;
  const cityVisual = getCityVisual(selectedCity);

  function selectCity(name: string) {
    setCity(name);
    setCustomCity("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setItinerary("");

    if (!selectedCity.trim()) {
      setError("Please select or enter a city.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city: selectedCity.trim(),
          days,
          budget,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setItinerary(data.itinerary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate itinerary.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-full overflow-hidden">
      <CityBackground city={selectedCity} />

      {/* Hero */}
      <header className="relative border-b border-white/50 bg-white/40 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/70 px-4 py-1.5 text-sm font-medium text-orange-800 shadow-sm backdrop-blur-sm">
                <span className="flex gap-0.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF9933]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-stone-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#138808]" />
                </span>
                Explore India with ANMOL&apos;s AI travel companion
              </div>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem]">
                {cityVisual ? (
                  <>
                    Discover{" "}
                    <span className="bg-gradient-to-r from-[#FF9933] via-amber-600 to-[#138808] bg-clip-text text-transparent">
                      {selectedCity}
                    </span>
                  </>
                ) : (
                  <>
                    Your perfect trip,
                    <span className="block bg-gradient-to-r from-[#FF9933] via-amber-500 to-[#138808] bg-clip-text text-transparent">
                      planned in seconds
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-stone-700">
                {cityVisual
                  ? `${cityVisual.monument} — ${cityVisual.highlight}`
                  : "Pick a city, set your days and budget — watch the backdrop transform as you explore India."}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {FEATURES.map((f) => (
                  <span
                    key={f.label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-sm text-stone-700 shadow-sm ring-1 ring-orange-100"
                  >
                    <span>{f.icon}</span>
                    {f.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <div className="relative mx-auto w-full max-w-sm lg:mx-0">
                <div className="animate-float absolute -right-2 -top-3 z-10 rounded-2xl bg-white/90 px-4 py-3 shadow-lg ring-1 ring-orange-100 backdrop-blur-sm">
                  <p className="text-xs text-stone-500">Your budget</p>
                  <p className="font-semibold text-orange-700">
                    {formatBudget(budget)} · {days} days
                  </p>
                </div>

                <div className="animate-float-delayed overflow-hidden rounded-3xl shadow-2xl shadow-stone-400/30 ring-1 ring-white/60">
                  {cityVisual ? (
                    <div className="relative h-64 w-full sm:h-72">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                        style={{ backgroundImage: `url("${cityVisual.image}")` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/30 via-transparent to-[#138808]/30" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <p className="text-3xl">{cityVisual.emoji}</p>
                        <p className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-bold">
                          {selectedCity}
                        </p>
                        <p className="mt-1 text-sm text-orange-100">{cityVisual.monument}</p>
                        <p className="mt-2 text-xs text-white/80">{cityVisual.highlight}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-64 w-full bg-gradient-to-br from-[#FF9933] via-white to-[#138808] p-8 sm:h-72">
                      <div className="flex h-full flex-col justify-between rounded-2xl bg-white/25 p-6 backdrop-blur-sm">
                        <p className="text-5xl">🇮🇳</p>
                        <div>
                          <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-stone-900">
                            Choose a city
                          </p>
                          <p className="mt-1 text-sm text-stone-700">
                            Saffron · White · Green — India awaits
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-xl shadow-orange-100/60 backdrop-blur-sm sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-lg text-white shadow-md">
              ✈️
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-stone-900">
                Plan your journey
              </h2>
              <p className="text-sm text-stone-500">Fill in the details below</p>
            </div>
          </div>

          {/* Quick city picks */}
          <div className="mb-6">
            <p className="mb-3 text-sm font-medium text-stone-600">Popular destinations</p>
            <div className="flex flex-wrap gap-2">
              {INDIAN_CITIES.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => selectCity(c.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    city === c.name
                      ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-200"
                      : "bg-stone-50 text-stone-700 ring-1 ring-stone-200 hover:bg-orange-50 hover:ring-orange-200"
                  }`}
                >
                  <span>{c.emoji}</span>
                  {c.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCity("custom")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  city === "custom"
                    ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-200"
                    : "bg-stone-50 text-stone-700 ring-1 ring-stone-200 hover:bg-orange-50 hover:ring-orange-200"
                }`}
              >
                ✏️ Other
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {city === "custom" && (
              <div className="sm:col-span-2">
                <label htmlFor="customCity" className="mb-2 block text-sm font-semibold text-stone-700">
                  Your city
                </label>
                <input
                  id="customCity"
                  type="text"
                  value={customCity}
                  onChange={(e) => setCustomCity(e.target.value)}
                  placeholder="e.g. Pondicherry, Hampi, Manali..."
                  className="w-full rounded-2xl border-0 bg-stone-50 px-4 py-3.5 text-stone-900 shadow-inner ring-1 ring-stone-200 outline-none transition focus:ring-2 focus:ring-orange-400"
                />
              </div>
            )}

            <div>
              <label htmlFor="days" className="mb-2 block text-sm font-semibold text-stone-700">
                📅 Number of days
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="days"
                  type="range"
                  min={1}
                  max={14}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-orange-100 accent-orange-500"
                />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg font-bold text-orange-700 ring-1 ring-orange-200">
                  {days}
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="budget" className="mb-2 block text-sm font-semibold text-stone-700">
                💰 Total budget
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-stone-400">
                  ₹
                </span>
                <input
                  id="budget"
                  type="number"
                  min={1000}
                  step={500}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full rounded-2xl border-0 bg-stone-50 py-3.5 pl-8 pr-4 text-stone-900 shadow-inner ring-1 ring-stone-200 outline-none transition focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <p className="mt-1.5 text-xs text-stone-400">
                ≈ {formatBudget(Math.round(budget / days))} per day
              </p>
            </div>
          </div>

          {selectedCity && cityVisual && (
            <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-orange-100">
              <div className="flex items-center gap-0">
                <div
                  className="h-20 w-24 shrink-0 bg-cover bg-center sm:h-24 sm:w-28"
                  style={{ backgroundImage: `url("${cityVisual.image}")` }}
                />
                <div className="flex flex-1 items-center gap-3 bg-gradient-to-r from-orange-50/90 to-amber-50/90 px-4 py-3 backdrop-blur-sm">
                  <span className="text-2xl">{cityVisual.emoji}</span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-orange-600">
                      {cityVisual.monument}
                    </p>
                    <p className="font-semibold text-stone-800">
                      {selectedCity} · {days} days · {formatBudget(budget)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group relative mt-8 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 px-6 py-4 text-lg font-bold text-white shadow-lg shadow-orange-300/50 transition hover:shadow-xl hover:shadow-orange-300/60 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span
              className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent ${
                loading ? "animate-shimmer" : ""
              }`}
            />
            <span className="relative flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Crafting your itinerary...
                </>
              ) : (
                <>
                  Generate itinerary
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </>
              )}
            </span>
          </button>

          {error && (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
              <span className="text-lg">⚠️</span>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
        </form>

        {loading && (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-orange-100 bg-white/80 px-6 py-16 text-center backdrop-blur-sm">
            <div className="animate-pulse-ring text-5xl">🧳</div>
            <p className="mt-4 font-[family-name:var(--font-playfair)] text-xl font-bold text-stone-800">
              Packing your adventure...
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Finding local food spots, hidden gems & transport routes
            </p>
          </div>
        )}

        {itinerary && !loading && (
          <section className="mt-10 overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xl shadow-orange-100/50">
            <div className="relative overflow-hidden px-6 py-6 sm:px-8">
              {cityVisual && (
                <>
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url("${cityVisual.image}")` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933]/85 via-amber-500/80 to-[#138808]/85" />
                </>
              )}
              {!cityVisual && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933] via-amber-500 to-[#138808]" />
              )}
              <div className="relative">
                <p className="text-sm font-medium text-orange-100">Your personalised plan</p>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white sm:text-3xl">
                  {days} days in {selectedCity}
                </h2>
                <p className="mt-1 text-orange-100">
                  {cityVisual?.monument} · {formatBudget(budget)} total budget
                </p>
              </div>
            </div>
            <div
              className="itinerary-content px-6 py-8 sm:px-8"
              dangerouslySetInnerHTML={{
                __html: `<p>${formatMarkdown(itinerary)}</p>`,
              }}
            />
          </section>
        )}
      </main>

      <footer className="relative border-t border-white/50 bg-white/35 py-8 text-center backdrop-blur-sm">
        <div className="mb-3 flex justify-center gap-1.5">
          <span className="h-1 w-10 rounded-full bg-[#FF9933]" />
          <span className="h-1 w-10 rounded-full bg-white ring-1 ring-stone-200" />
          <span className="h-1 w-10 rounded-full bg-[#138808]" />
        </div>
        <p className="text-sm text-stone-600">
          Build by <span className="font-semibold text-orange-700">Anmol</span>
        </p>
      </footer>
    </div>
  );
}
