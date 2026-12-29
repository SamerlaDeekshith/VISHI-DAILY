import { Leaf, Truck } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#c5f36a] text-[#142016] text-[11px] sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center font-medium tracking-wide">
        <Leaf className="h-3.5 w-3.5 text-[#35573a]" />
        <span>Fresh picks, fair prices, delivered with care</span>
        <span className="mx-1 hidden text-[#19311e]/40 sm:inline">·</span>
        <span className="hidden items-center gap-1.5 text-[#27442d]/80 sm:inline-flex"><Truck className="h-3.5 w-3.5" /> Free delivery over Rs 500</span>
      </div>
    </div>
  );
}
