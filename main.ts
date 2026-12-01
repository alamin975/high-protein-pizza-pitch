import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One kilo of pizza that actually earns its protein badge. " +
  "Start with a high-protein dough — Greek yoghurt and flour, or a chicken-breast base — " +
  "then load it honestly: 200g mozzarella, 150g seasoned chicken breast, a handful of turkey pepperoni and a smear of tomato sauce, " +
  "baked in a home oven at 220°C until the crust blisters. " +
  "That is roughly 140g of protein in the whole kilo, about 35g a quarter, with real cheese pull and real crust — no chalky powder taste, no sad diet slice. " +
  "Slice it, share it, and still hit your protein goal before dessert.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
