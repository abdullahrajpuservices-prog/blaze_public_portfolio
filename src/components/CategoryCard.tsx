import type { PortfolioCategory } from '../data/portfolio';
import { MediaPreview } from './MediaPreview';

interface CategoryCardProps {
  category: PortfolioCategory;
  onOpen: (category: PortfolioCategory, triggerEl: HTMLButtonElement | null) => void;
}

export function CategoryCard({ category, onOpen }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={(event) => onOpen(category, event.currentTarget)}
      aria-label={`Open ${category.title} gallery`}
      className="card-surface group flex h-full w-full flex-col rounded-lg border border-[#e2e2df] bg-white p-3.5 text-left hover:border-[#b9b9b3] hover:bg-[#fcfcfb] dark:border-[#2b2b29] dark:bg-[#181818] dark:hover:border-[#4a4a46] dark:hover:bg-[#1c1c1b]"
    >
      <MediaPreview item={category.preview} />
      <div className="mt-3 flex flex-col gap-1">
        <h2 className="text-lg font-semibold leading-snug tracking-tight text-[#141414] dark:text-[#f0f0ee]">
          {category.title}
        </h2>
        <p className="text-sm font-normal leading-relaxed text-[#52524e] dark:text-[#a8a8a2]">
          {category.description}
        </p>
      </div>
    </button>
  );
}
