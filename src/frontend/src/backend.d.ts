import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PriceCents = bigint;
export interface Sticker {
    id: bigint;
    name: string;
    tags: Array<string>;
    description: string;
    emoji: string;
    category: Category;
    rating: bigint;
    price: PriceCents;
    reviewCount: bigint;
}
export enum Category {
    memes = "memes",
    holidays = "holidays",
    food = "food",
    travel = "travel",
    gaming = "gaming",
    emojis = "emojis",
    animals = "animals",
    random = "random",
    sports = "sports",
    popCulture = "popCulture"
}
export interface backendInterface {
    getAllStickers(): Promise<Array<Sticker>>;
    getCategories(): Promise<Array<string>>;
    getStickersByCategory(category: Category): Promise<Array<Sticker>>;
    searchStickers(searchTerm: string): Promise<Array<Sticker>>;
}
