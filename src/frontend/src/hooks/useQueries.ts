import { useQuery } from "@tanstack/react-query";
import type { Sticker } from "../backend.d";
import type { Category } from "../backend.d";
import { useActor } from "./useActor";

export function useAllStickers() {
  const { actor, isFetching } = useActor();
  return useQuery<Sticker[]>({
    queryKey: ["stickers", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStickers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStickersByCategory(category: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Sticker[]>({
    queryKey: ["stickers", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (!category) return actor.getAllStickers();
      const cat = category as Category;
      return actor.getStickersByCategory(cat);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchStickers(query: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Sticker[]>({
    queryKey: ["stickers", "search", query],
    queryFn: async () => {
      if (!actor) return [];
      if (!query.trim()) return actor.getAllStickers();
      return actor.searchStickers(query);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategories() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}
