"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Creation } from "@/data/creations";

export interface RequestItem {
  id: string;
  name: string;
  category: string;
  image: string;
  quantity: number;
  note: string;
}

interface RequestContextValue {
  items: RequestItem[];
  isOpen: boolean;
  count: number;
  hydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (creation: Creation) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateNote: (id: string, note: string) => void;
  isInRequest: (id: string) => boolean;
  clear: () => void;
}

const STORAGE_KEY = "kreatica.request.v1";

const RequestContext = createContext<RequestContextValue | null>(null);

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RequestItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted request from localStorage after mount (avoids hydration mismatch).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RequestItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore malformed storage — start with an empty request.
    }
    setHydrated(true);
  }, []);

  // Persist any change once hydrated.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable (private mode) — fail silently.
    }
  }, [items, hydrated]);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);
  const toggleDrawer = useCallback(() => setIsOpen((v) => !v), []);

  const addItem = useCallback((creation: Creation) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === creation.id);
      if (existing) {
        return prev.map((i) =>
          i.id === creation.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: creation.id,
          name: creation.name,
          category: creation.category,
          image: creation.image,
          quantity: 1,
          note: "",
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
      )
    );
  }, []);

  const updateNote = useCallback((id: string, note: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, note } : i)));
  }, []);

  const isInRequest = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items]
  );

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const value = useMemo<RequestContextValue>(
    () => ({
      items,
      isOpen,
      count,
      hydrated,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateNote,
      isInRequest,
      clear,
    }),
    [
      items,
      isOpen,
      count,
      hydrated,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateNote,
      isInRequest,
      clear,
    ]
  );

  return (
    <RequestContext.Provider value={value}>{children}</RequestContext.Provider>
  );
}

export function useRequest(): RequestContextValue {
  const ctx = useContext(RequestContext);
  if (!ctx) {
    throw new Error("useRequest must be used within a RequestProvider");
  }
  return ctx;
}
