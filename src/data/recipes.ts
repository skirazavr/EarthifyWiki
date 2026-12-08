export interface RecipeLayout {
  width: number;
  slots: Record<string, [number, number]>;
}

export const RECIPE_SLOT_SIZE = 48;

export const RECIPE_LAYOUTS: Record<string, RecipeLayout> = {
  crafting: {
    width: 384,
    slots: {
      i1: [21, 21],
      i2: [75, 21],
      i3: [129, 21],
      i4: [21, 75],
      i5: [75, 75],
      i6: [129, 75],
      i7: [21, 129],
      i8: [75, 129],
      i9: [129, 129],
      output: [303, 75],
    },
  },
  extractor: {
    width: 384,
    slots: {
      input: [75, 75],
      output: [250, 75],
    },
  },
};

export const RECIPE_ITEM_INFO: Record<string, { name: string; color: string }> = {
  mixture: { name: "Mixture", color: "#7391C8" },
  survivor_medallion: { name: "Survivor's Medallion", color: "#7391C8" },
  mountain_elixir: { name: "Mountain Elixir", color: "#FAE199" },
  forest_elixir: { name: "Forest Elixir", color: "#D88A73" },
  fir_oil: { name: "Fir Oil", color: "#D88A73" },
  winter_flower: { name: "Winter Flower", color: "#FAE199" },
  mahonia_berries: { name: "Mahonia Berries", color: "#FAE199" },
  mahonia_tea: { name: "Mahonia Tea", color: "#FAE199" },
  rosewood_oil: { name: "Rosewood Oil", color: "#FAE199" },
  hunter_stew: { name: "Hunter's Stew", color: "#eaecf0" },
  cooked_duck_meat: { name: "Cooked Duck", color: "#eaecf0" },
  extractor: { name: "Extractor", color: "#FAE199" },
  nether_star: { name: "Nether Star", color: "#55FFFF" },
};
