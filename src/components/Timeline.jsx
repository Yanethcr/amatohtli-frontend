import { useContext } from "react"
import { AppContext } from "../context/AppContext"
import { getObjectsByYear, getUnknownObjects } from "../api/api"

const PERIODS = [
  { range: [400, 900],  color: "#c9830a", label: "Antigüedad Temprana (400–900)" },
  { range: [1000, 1500], color: "#2d6a5a", label: "Clásico (1000–1500)" },
  { range: [1600, 1700], color: "#c9830a", label: "Posclásico Temprano (1600–1700)", dot: true },
  { range: [1800, 2000], color: "#b85c38", label: "Posclásico Tardío (1800–2000)" },
]

function getPeriodColor(year) {
  if (year === "Fecha desconocida") return "#a09080"
  if (year >= 400 && year <= 900) return "#c9830a"
  if (year >= 1000 && year <= 1500) return "#2d6a5a"
  if (year >= 1600 && year <= 1700) return "#e8a012"
  if (year >= 1800 && year <= 2000) return "#b85c38"
  return "#7a6e5f"
}

export default function Timeline() {
  const { selectedYear, setSelectedYear, availableYears } = useContext(AppContext)

  return (
    <div className="bg-[#f5f0e8] border-b border-[#d9d0bc]">
      {/* Pills de años */}
      <div className="flex gap-2 overflow-x-auto px-6 py-3 scrollbar-hide">
        {availableYears.map((year) => {
          const color = getPeriodColor(year)
          const isSelected = selectedYear === year
          return (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              style={{
                backgroundColor: isSelected ? color : "transparent",
                borderColor: isSelected ? color : color + "60",
                color: isSelected ? "#fff" : color,
              }}
              className="px-3 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition-all duration-200 hover:opacity-90 flex-shrink-0 cursor-pointer"
            >
              {year === "Fecha desconocida" ? "Fecha desconocida" : `Siglo ${Math.floor(year / 100) + 1} (${year} d.C.)`}
            </button>
          )
        })}
      </div>

      {/* Leyenda de períodos */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 px-6 pb-3 text-xs text-[#7a6e5f]">
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-[#c9830a]" /> Antigüedad Temprana (400–900)
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2d6a5a]" /> Clásico (1000–1500)
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e8a012]" /> Posclásico Temprano (1600–1700)
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-[#b85c38]" /> Posclásico Tardío (1800–2000)
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-[#a09080]" /> Fecha desconocida
        </span>
      </div>
    </div>
  )
}