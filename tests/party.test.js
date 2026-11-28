import { test } from "node:test";
import assert from "node:assert/strict";

import { Party } from "../game/parties/Party.js";
import { Adventurer } from "../game/adventurers/Adventurer.js";

import { MAX_PARTY_SIZE } from "../game/parties/partyConstants.js";

function createTestParty() {
    const party = new Party();

    party.addMember(new Adventurer("Aldric", "Warrior"));
    party.addMember(new Adventurer("Lyra", "Mage"));
    party.addMember(new Adventurer("Freya", "Cleric"));

    return party;
}

test("A new party starts empty", () => {
    const party = new Party();

    assert.equal(party.getMemberCount(), 0);
    assert.equal(party.isEmpty(), true);
});

test("A party has the correct maximum size", () => {
    const party = new Party();

    assert.equal(party.maxMembers, MAX_PARTY_SIZE);
});

test("An adventurer can join a party", () => {
    const party = new Party();
    const adventurer = new Adventurer("Aldric", "Warrior");

    const result = party.addMember(adventurer);

    assert.equal(result.success, true);
    assert.equal(party.getMemberCount(), 1);
});

test("Duplicate party members are rejected", () => {
    const party = new Party();
    const adventurer = new Adventurer("Aldric", "Warrior");

    party.addMember(adventurer);

    const result = party.addMember(adventurer);

    assert.equal(result.success, false);
    assert.equal(party.getMemberCount(), 1);
});

test("Unavailable adventurers cannot join a party", () => {
    const party = new Party();
    const adventurer = new Adventurer("Aldric", "Warrior");

    adventurer.status = "On Quest";

    const result = party.addMember(adventurer);

    assert.equal(result.success, false);
    assert.equal(party.getMemberCount(), 0);
});

test("A full party cannot accept another member", () => {
    const party = createTestParty();
    const adventurer = new Adventurer("Kael", "Rogue");

    const result = party.addMember(adventurer);

    assert.equal(result.success, false);
    assert.equal(party.getMemberCount(), 3);
});

test("A full party is correctly identified", () => {
    const party = createTestParty();

    assert.equal(party.isFull(), true);
});

test("Available party slots are calculated correctly", () => {
    const party = new Party();

    party.addMember(new Adventurer("Aldric", "Warrior"));

    assert.equal(party.getAvailableSlots(), 2);
});

test("A party member can be removed", () => {
    const party = createTestParty();
    const member = party.getMembers()[0];

    const result = party.removeMember(member.id);

    assert.equal(result.success, true);
    assert.equal(party.getMemberCount(), 2);
});

test("Removing a nonexistent member is rejected", () => {
    const party = createTestParty();

    const result = party.removeMember("invalid-id");

    assert.equal(result.success, false);
    assert.equal(party.getMemberCount(), 3);
});

test("An empty party is not ready", () => {
    const party = new Party();

    assert.equal(party.isReady(), false);
});

test("A party with available members is ready", () => {
    const party = createTestParty();

    assert.equal(party.isReady(), true);
});

test("A party with an unavailable member is not ready", () => {
    const party = createTestParty();

    party.getMembers()[0].status = "On Quest";

    assert.equal(party.isReady(), false);
});

test("Combined party attributes are calculated correctly", () => {
    const party = createTestParty();

    assert.deepEqual(party.getCombinedAttributes(), {
        strength: 25,
        defence: 30,
        intelligence: 42,
        agility: 20,
        vitality: 37,
        luck: 26
    });
});

test("Average party level is calculated correctly", () => {
    const party = createTestParty();
    const members = party.getMembers();

    members[0].gainExperience(100);
    members[1].gainExperience(300);

    assert.equal(party.getAverageLevel(), 2);
});

test("An empty party has an average level of zero", () => {
    const party = new Party();

    assert.equal(party.getAverageLevel(), 0);
});

test("An empty party has a total power of zero", () => {
    const party = new Party();

    assert.equal(party.getTotalPower(), 0);
});

test("Three level 1 adventurers have a total power of 180", () => {
    const party = createTestParty();

    assert.equal(party.getTotalPower(), 180);
});

test("Levelling up a party member increases total power", () => {
    const party = createTestParty();
    const members = party.getMembers();

    members[0].gainExperience(100);

    assert.equal(party.getTotalPower(), 192);
});