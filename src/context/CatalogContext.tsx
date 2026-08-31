"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { FilterCategory } from "@/data/creations";

interface CatalogContextValue {
  activeFilter: FilterCategory;
  setFilter: (filter: FilterCategory) => void;
  /** Set the filter and smoothly scroll to the catalog section. */
  selectAndScroll: (filter: FilterCategory) => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("Tous");

  const setFilter = useCallback((filter: FilterCategory) => {
    setActiveFilter(filter);
  }, []);

  const selectAndScroll = useCallback((filter: FilterCategory) => {
    setActiveFilter(filter);
    const el = document.getElementById("creations");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const value = useMemo(
    () => ({ activeFilter, setFilter, selectAndScroll }),
    [activeFilter, setFilter, selectAndScroll]
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error("useCatalog must be used within a CatalogProvider");
  }
  return ctx;
}
