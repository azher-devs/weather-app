import React, { useEffect } from 'react';
import { X, Bookmark, MapPin, Trash2, Plus } from 'lucide-react';
import { formatCityLabel } from '../../business/utils/weatherUtils';

export default function FavoriteCities({
  isOpen,
  onClose,
  favorites,
  activeCity,
  isCurrentCityFavorite,
  onSelectCity,
  onToggleFavorite,
  onRemoveFavorite,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/35"
      role="dialog"
      aria-modal="true"
      aria-label="Favorite cities"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-sm bg-cream border-l-[3px] border-ink h-full p-6 flex flex-col shadow-neo-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-ink">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-sun border-2 border-ink rounded-lg flex items-center justify-center shadow-[2px_2px_0px_#171717]">
              <Bookmark className="w-5 h-5 text-ink" strokeWidth={2.5} />
            </div>
            <h2 className="font-display text-xl font-bold text-ink">
              Favorite Cities
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close favorite cities panel"
            className="w-9 h-9 neo-button bg-white flex items-center justify-center"
          >
            <X className="w-5 h-5 text-ink" strokeWidth={2.5} />
          </button>
        </div>

        {/* Quick-Save Current City */}
        {activeCity && !isCurrentCityFavorite && (
          <div className="mt-5 bg-sun neo-card p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/75 mb-1">
              Currently Viewing
            </p>
            <div className="flex items-center justify-between gap-3">
              <p className="font-display font-bold text-ink truncate">
                {formatCityLabel(activeCity)}
              </p>
              <button
                type="button"
                onClick={() => onToggleFavorite(activeCity)}
                className="neo-button bg-white px-3 py-1.5 text-xs font-display font-bold flex items-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
                Save
              </button>
            </div>
          </div>
        )}

        {/* Saved List */}
        <div className="mt-5 flex-1 overflow-y-auto space-y-3 pr-1">
          {favorites.length === 0 ? (
            <div className="bg-white neo-card p-6 text-center">
              <Bookmark
                className="w-9 h-9 text-ink mx-auto mb-3"
                strokeWidth={2.2}
              />
              <p className="font-display font-bold text-ink mb-1">
                No favorite cities yet
              </p>
              <p className="text-sm text-ink/70">
                Save your most-checked cities to switch between them in one click.
              </p>
            </div>
          ) : (
            favorites.map((city) => {
              const isActive =
                activeCity &&
                activeCity.latitude.toFixed(2) === city.latitude.toFixed(2) &&
                activeCity.longitude.toFixed(2) === city.longitude.toFixed(2);

              return (
                <div
                  key={city.id}
                  className={`neo-card flex items-center justify-between gap-2 p-3 transition-colors ${
                    isActive ? 'bg-sun' : 'bg-white hover:bg-cream-card'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCity(city);
                      onClose();
                    }}
                    className="flex-1 flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-ink shrink-0" strokeWidth={2.5} />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-ink truncate">
                        {city.name}
                      </p>
                      <p className="text-xs font-medium text-ink/70 truncate">
                        {[city.admin1, city.country].filter(Boolean).join(', ') || 'Saved location'}
                      </p>
                    </div>
                  </button>

                  {isActive && (
                    <span className="text-[11px] font-display font-bold px-2 py-0.5 rounded border-2 border-ink bg-white shrink-0">
                      Active
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(city)}
                    aria-label={`Remove ${city.name} from favorites`}
                    className="p-2 rounded-lg border-2 border-transparent hover:border-ink hover:bg-coral/40 text-ink transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={2.4} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        <p className="pt-4 mt-4 border-t-2 border-ink/15 text-xs font-medium text-ink/65">
          Saved locally in your browser.
        </p>
      </aside>
    </div>
  );
}
