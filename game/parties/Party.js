import { randomUUID } from "node:crypto";

import { MIN_PARTY_SIZE, MAX_PARTY_SIZE } from "./partyConstants.js";

export class Party {
    constructor() {
        this.id = randomUUID();
        this.members = [];
        this.maxMembers = MAX_PARTY_SIZE;
    }

    addMember(adventurer) {
        if (this.isFull()) {
            return {
                success: false,
                message: "The party is full."
            };
        }

        const alreadyMember = this.members.some(
            member => member.id === adventurer.id
        );

        if (alreadyMember) {
            return {
                success: false,
                message: "This adventurer is already in the party."
            };
        }

        if (adventurer.status !== "Available") {
            return {
                success: false,
                message: "This adventurer is unavailable."
            };
        }

        this.members.push(adventurer);

        return {
            success: true,
            message: `${adventurer.name} has joined the party.`
        };
    }

    removeMember(adventurerId) {
        const memberIndex = this.members.findIndex(
            member => member.id === adventurerId
        );

        if (memberIndex === -1) {
            return {
                success: false,
                message: "Adventurer not found in the party."
            };
        }

        const removedMember = this.members.splice(
            memberIndex,
            1
        )[0];

        return {
            success: true,
            message: `${removedMember.name} has left the party.`
        };
    }

    getMembers() {
        return [...this.members];
    }

    getMemberCount() {
        return this.members.length;
    }

    getAvailableSlots() {
        return this.maxMembers - this.getMemberCount();
    }

    isFull() {
        return this.getMemberCount() >= this.maxMembers;
    }

    isEmpty() {
        return this.getMemberCount() === 0;
    }

    isReady() {
        return (
            this.getMemberCount() >= MIN_PARTY_SIZE &&
            this.getMemberCount() <= this.maxMembers &&
            this.members.every(
                member => member.status === "Available"
            )
        );
    }

    getCombinedAttributes() {
        const combined = {
            strength: 0,
            defence: 0,
            intelligence: 0,
            agility: 0,
            vitality: 0,
            luck: 0
        };

        for (const member of this.members) {
            const attributes = member.getAttributes();

            for (const attribute of Object.keys(combined)) {
                combined[attribute] += attributes[attribute];
            }
        }

        return combined;
    }

    getTotalPower() {
        const attributes = this.getCombinedAttributes();

        return Object.values(attributes).reduce(
            (total, value) => total + value,
            0
        );
    }

    getAverageLevel() {
        if (this.isEmpty()) {
            return 0;
        }

        const totalLevel = this.members.reduce(
            (total, member) => total + member.level,
            0
        );

        return Number(
            (totalLevel / this.getMemberCount()).toFixed(2)
        );
    }

    getSummary() {
        return {
            id: this.id,
            memberCount: this.getMemberCount(),
            maxMembers: this.maxMembers,
            availableSlots: this.getAvailableSlots(),
            averageLevel: this.getAverageLevel(),
            totalPower: this.getTotalPower(),
            isReady: this.isReady(),
            attributes: this.getCombinedAttributes()
        };
    }
}