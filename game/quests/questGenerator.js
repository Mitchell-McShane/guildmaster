import { Quest } from "./Quest.js";
import { QUEST_TEMPLATES } from "./questTemplates.js";

import { randomInt, randomElement } from "../utils/random.js";

import { getAccessibleQuestRanks, getQuestRankConfig, calculateQuestRewards } from "./questRules.js";

export function generateQuest(guildRank = "F") {
    const accessibleRanks = getAccessibleQuestRanks(guildRank);

    const rank = randomElement(accessibleRanks);
    const template = randomElement(QUEST_TEMPLATES);

    const config = getQuestRankConfig(rank);

    const difficulty = randomInt(
        config.minDifficulty,
        config.maxDifficulty
    );

    const duration = randomInt(
        config.minDuration,
        config.maxDuration
    );

    const rewards = calculateQuestRewards(
        rank,
        template.baseRewards
    );

    return new Quest({
        title: template.title,
        description: template.description,
        type: template.type,
        rank,
        difficulty,
        duration,
        rewards
    });
}

export function generateQuests(amount, guildRank = "F") {
    if (!Number.isInteger(amount) || amount < 0) {
        throw new Error(`Invalid quest amount: ${amount}`);
    }

    getAccessibleQuestRanks(guildRank);

    const quests = [];

    for (let i = 0; i < amount; i++) {
        quests.push(generateQuest(guildRank));
    }

    return quests;
}

export function filterQuestsByType(quests, type) {
    return quests.filter(quest => quest.type === type);
}