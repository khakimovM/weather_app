import { Star, X, MapPin } from "lucide-react";

const Sidebar = ({ favorites, onSelect, onRemove }: any) => (
  <aside className="bg-white/5 border border-white/10 p-8 rounded-[40px] h-full shadow-xl">
    <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white/90 uppercase tracking-widest">
      <Star size={18} className="text-yellow-400" fill="#fbbf24" /> Favorites
    </h3>
    <div className="space-y-3">
      {favorites.length === 0 && (
        <p className="text-xs opacity-30 italic text-center py-10">
          Add cities to your favorites list
        </p>
      )}
      {favorites.map((city: string) => (
        <div
          key={city}
          className="group flex justify-between items-center p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/10"
        >
          <div
            onClick={() => onSelect(city)}
            className="flex items-center gap-3 cursor-pointer flex-1"
          >
            <MapPin size={14} className="opacity-40" />
            <span className="text-sm font-medium text-white/80">{city}</span>
          </div>
          <button
            onClick={() => onRemove(city)}
            className="text-white/20 hover:text-red-400 transition-colors p-1"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  </aside>
);

export default Sidebar;
