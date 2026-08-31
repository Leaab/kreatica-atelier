"use client";

import { ShoppingBag, ArrowRight } from "lucide-react";
import { useRequest } from "@/context/RequestContext";

export default function MobileStickyCTA() {
  const { count, hydrated, openDrawer } = useRequest();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/8 bg-cream/95 p-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={openDrawer}
          aria-label="Voir ma demande"
          className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-ink"
        >
          <ShoppingBag className="h-5 w-5" aria-hidden />
          {hydrated && count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-white">
              {count}
            </span>
          )}
        </button>
        <a href="#contact" className="btn-gold flex-1">
          Demander un devis
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}
