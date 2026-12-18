export const BATTLE = {
    dash: {
        goingDuration: 140,
        returningDuration: 300,
        easeOut: 'Cubic.easeIn',
        easeBack: 'Cubic.easeOut'
    },
    recoil: {
        push: 18,            // px the defender is shoved away from the attacker
        squashX: 1.08,        // instant squash on contact: a bit wider...
        squashY: 0.92,       // ...and a bit shorter
        pushDuration: 80,
        returnDuration: 170,
        pushEase: 'Quad.easeOut',
        returnEase: 'Back.easeOut'
    },
    crack: {
        factor: 0.25,        // chance = (damage taken / structure) * factor
        maxCracks: 3         // the third crack shatters the fighter
    },
    // PLACEHOLDER stats until shapes decide them
    stats: {
        player: { damage: 150, structure: 500 },
        enemy: { damage: 150, structure: 500 }
    },
    replyDelay: 250,          // ms between the player's hit and the enemy starting its reply
    autoAttackInterval: 1200, // ms of rest between the end of one attack and the start of the next
    speeds: [1, 2, 3]         // battle speed multipliers the button cycles through
};
