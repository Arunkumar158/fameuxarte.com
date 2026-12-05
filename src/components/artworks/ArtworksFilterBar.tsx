const CATEGORIES = ["All works", "Abstract", "Landscape", "Portrait", "Sculpture"];

interface ArtworksFilterBarProps {
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  selectedSort?: string;
  onSortChange?: (sort: string) => void;
}

const ArtworksFilterBar = ({
  selectedCategory = "All works",
  onCategoryChange,
  selectedSort = "recent",
  onSortChange,
}: ArtworksFilterBarProps) => {
  return (
    <div className="sticky top-0 z-10 border-b border-b-[0.5px] border-border-faint bg-surface-1 px-6 py-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange?.(category)}
                  className={
                    isActive
                      ? "rounded-full border border-[rgba(201,169,110,0.3)] bg-[rgba(201,169,110,0.12)] px-3 py-[6px] text-[12px] text-gold"
                      : "rounded-full border border-[#2a2a2a] bg-transparent px-3 py-[6px] text-[12px] text-[#666] transition-colors hover:border-gold/30 hover:text-[#aaa]"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>

          <select
            value={selectedSort}
            onChange={(e) => onSortChange?.(e.target.value)}
            aria-label="Sort artworks"
            className="rounded-md border border-border-subtle bg-surface-2 px-3 py-[6px] text-[12px] text-[#888] outline-none"
          >
            <option value="recent">Most recent</option>
            <option value="price_asc">Price: Low to high</option>
            <option value="price_desc">Price: High to low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ArtworksFilterBar;
