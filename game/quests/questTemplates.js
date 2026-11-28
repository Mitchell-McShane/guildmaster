import { QUEST_TYPES } from "./questConstants.js";

export const QUEST_TEMPLATES = [
    {
        title: "Goblin Trouble",
        description: "Eliminate goblins threatening a nearby village.",
        type: QUEST_TYPES.COMBAT,
        baseRewards: {
            gold: 120,
            experience: 80,
            reputation: 5
        }
    },
    {
        title: "Wolf Infestation",
        description: "Defeat wolves attacking local livestock.",
        type: QUEST_TYPES.COMBAT,
        baseRewards: {
            gold: 100,
            experience: 70,
            reputation: 4
        }
    },
    {
        title: "Bandit Camp",
        description: "Clear a bandit camp near a major trade route.",
        type: QUEST_TYPES.COMBAT,
        baseRewards: {
            gold: 160,
            experience: 110,
            reputation: 7
        }
    },
    {
        title: "Medicinal Herbs",
        description: "Collect medicinal herbs for the local apothecary.",
        type: QUEST_TYPES.GATHERING,
        baseRewards: {
            gold: 60,
            experience: 40,
            reputation: 3
        }
    },
    {
        title: "Rare Crystals",
        description: "Gather magical crystals from a nearby cavern.",
        type: QUEST_TYPES.GATHERING,
        baseRewards: {
            gold: 110,
            experience: 75,
            reputation: 4
        }
    },
    {
        title: "Alchemist's Ingredients",
        description: "Collect rare ingredients for the town alchemist.",
        type: QUEST_TYPES.GATHERING,
        baseRewards: {
            gold: 90,
            experience: 60,
            reputation: 4
        }
    },
    {
        title: "Merchant Escort",
        description: "Protect a merchant travelling through dangerous territory.",
        type: QUEST_TYPES.ESCORT,
        baseRewards: {
            gold: 180,
            experience: 120,
            reputation: 6
        }
    },
    {
        title: "Pilgrim Protection",
        description: "Escort pilgrims safely to a sacred temple.",
        type: QUEST_TYPES.ESCORT,
        baseRewards: {
            gold: 130,
            experience: 90,
            reputation: 8
        }
    },
    {
        title: "Supply Caravan",
        description: "Protect a caravan delivering supplies to a remote settlement.",
        type: QUEST_TYPES.ESCORT,
        baseRewards: {
            gold: 150,
            experience: 100,
            reputation: 5
        }
    },
    {
        title: "Forgotten Ruins",
        description: "Investigate ancient ruins hidden within the forest.",
        type: QUEST_TYPES.EXPLORATION,
        baseRewards: {
            gold: 150,
            experience: 100,
            reputation: 6
        }
    },
    {
        title: "Missing Supplies",
        description: "Investigate the disappearance of a supply shipment.",
        type: QUEST_TYPES.EXPLORATION,
        baseRewards: {
            gold: 90,
            experience: 60,
            reputation: 4
        }
    },
    {
        title: "Uncharted Cavern",
        description: "Explore and map a recently discovered cavern.",
        type: QUEST_TYPES.EXPLORATION,
        baseRewards: {
            gold: 140,
            experience: 95,
            reputation: 5
        }
    }
];