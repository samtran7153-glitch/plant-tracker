import { Search, Filter, X } from 'lucide-react'

export default function SearchBar({ search, setSearch, filterLocation, setFilterLocation, filterSunlight, setFilterSunlight, filterStatus, setFilterStatus, locations }) {
  const hasFilters = filterLocation || filterSunlight || filterStatus

  const clearFilters = () => {
    setFilterLocation('')
    setFilterSunlight('')
    setFilterStatus('')
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or species..."
          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          className="px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white text-sm text-gray-700"
        >
          <option value="">All locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <select
          value={filterSunlight}
          onChange={(e) => setFilterSunlight(e.target.value)}
          className="px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white text-sm text-gray-700"
        >
          <option value="">All light</option>
          <option value="low">Low light</option>
          <option value="medium">Medium light</option>
          <option value="bright">Bright indirect</option>
          <option value="direct">Direct sun</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-plant-500 focus:border-transparent outline-none transition-all bg-white text-sm text-gray-700"
        >
          <option value="">All plants</option>
          <option value="overdue">Needs water</option>
          <option value="soon">Water soon</option>
          <option value="ok">All good</option>
        </select>

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-sm text-gray-500 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
