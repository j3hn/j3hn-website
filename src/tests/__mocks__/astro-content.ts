export type CollectionEntry<T extends string> = {
  id: string;
  data: Record<string, unknown>;
};

export const getCollection = async () => [];
export const render = async (_entry: unknown) => ({ Content: null, headings: [] });
export const defineCollection = (config: unknown) => config;
