import { test } from "node:test";
import assert from "node:assert/strict";
import { Quest } from "../game/quests/Quest.js";
import { generateQuest, generateQuests, filterQuestsByType } from "../game/quests/questGenerator.js";
import { QUEST_TYPES, QUEST_STATUS } from "../game/quests/questConstants.js";
import { getAccessibleQuestRanks, isValidDifficulty, isValidDuration } from "../game/quests/questRules.js";

test("Generated quest is an instance of Quest", () => {
    const quest = generateQuest();

    assert.ok(quest instanceof Quest);
});

test("Generated quest has a valid quest type", () => {
    const quest = generateQuest();

    assert.ok(
        Object.values(QUEST_TYPES).includes(quest.type)
    );
});

test("A rank F guild only generates rank F quests", () => {
    const quests = generateQuests(20, "F");

    for (const quest of quests) {
        assert.equal(quest.rank, "F");
    }
});

test("Generated quests respect the guild's accessible ranks", () => {
    const quests = generateQuests(50, "C");
    const accessibleRanks = getAccessibleQuestRanks("C");

    for (const quest of quests) {
        assert.ok(accessibleRanks.includes(quest.rank));
    }
});

test("Generated quests have valid difficulty values", () => {
    const quests = generateQuests(50, "S");

    for (const quest of quests) {
        assert.equal(
            isValidDifficulty(quest.rank, quest.difficulty),
            true
        );
    }
});

test("Generated quests have valid durations", () => {
    const quests = generateQuests(50, "S");

    for (const quest of quests) {
        assert.equal(
            isValidDuration(quest.rank, quest.duration),
            true
        );
    }
});

test("Generated quests start with Available status", () => {
    const quests = generateQuests(10);

    for (const quest of quests) {
        assert.equal(quest.status, QUEST_STATUS.AVAILABLE);
    }
});

test("Correct number of quests are generated", () => {
    const quests = generateQuests(5);

    assert.equal(quests.length, 5);
});

test("Generating zero quests returns an empty array", () => {
    const quests = generateQuests(0);

    assert.deepEqual(quests, []);
});

test("Generated quests have unique IDs", () => {
    const quests = generateQuests(20);

    const ids = quests.map(quest => quest.id);
    const uniqueIds = new Set(ids);

    assert.equal(uniqueIds.size, quests.length);
});

test("Invalid quest amounts are rejected", () => {
    assert.throws(
        () => generateQuests(-5),
        /Invalid quest amount/
    );
});

test("Invalid guild ranks are rejected", () => {
    assert.throws(
        () => generateQuest("Z"),
        /Invalid guild rank/
    );
});

function createTestQuests() {
    return [
        {
            title: "Goblin Trouble",
            type: QUEST_TYPES.COMBAT
        },
        {
            title: "Medicinal Herbs",
            type: QUEST_TYPES.GATHERING
        },
        {
            title: "Bandit Camp",
            type: QUEST_TYPES.COMBAT
        },
        {
            title: "Merchant Escort",
            type: QUEST_TYPES.ESCORT
        }
    ];
}

test("Filtering Combat quests returns only Combat quests", () => {
    const quests = createTestQuests();

    const filtered = filterQuestsByType(
        quests,
        QUEST_TYPES.COMBAT
    );

    assert.deepEqual(filtered, [
        {
            title: "Goblin Trouble",
            type: QUEST_TYPES.COMBAT
        },
        {
            title: "Bandit Camp",
            type: QUEST_TYPES.COMBAT
        }
    ]);
});

test("Filtering with no matches returns an empty array", () => {
    const quests = createTestQuests();

    const filtered = filterQuestsByType(
        quests,
        QUEST_TYPES.EXPLORATION
    );

    assert.deepEqual(filtered, []);
});

test("Filtering quests does not modify the original array", () => {
    const quests = createTestQuests();
    const originalQuests = createTestQuests();

    const filtered = filterQuestsByType(
        quests,
        QUEST_TYPES.COMBAT
    );

    assert.deepEqual(quests, originalQuests);
    assert.notStrictEqual(filtered, quests);
});