import { Guild } from "./guild/Guild.js";
import { generateAdventurers } from "./adventurers/adventurerGenerator.js";
import { generateQuests } from "./quests/questGenerator.js";

console.log("==============================");
console.log("       GUILDMASTER v0.1       ");
console.log("==============================");

const guild = new Guild("The Silver Dawn");

console.log("\n--- Guild Information ---");
console.table(guild.getSummary());

console.log("\n--- Recruitment Tavern ---");

const recruits = generateAdventurers(5);

for (const recruit of recruits) {
    console.log(
        `${recruit.getSummary()} | ${recruit.recruitmentCost} gold`
    );
}

console.log("\n--- Quest Board ---");

const quests = generateQuests(5, guild.rank);

console.table(
    quests.map(quest => ({
        Title: quest.title,
        Type: quest.type,
        Rank: quest.rank,
        Difficulty: quest.difficulty,
        Days: quest.duration,
        Gold: quest.rewards.gold,
        XP: quest.rewards.experience,
        Reputation: quest.rewards.reputation
    }))
);