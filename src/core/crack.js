// Pure game rules: no Phaser in here, so they can be tested on their own.

// Chance that a hit cracks a fighter.
// The more damage it has accumulated relative to its structure, the likelier it cracks.
// Always between 0 and 1.
export function crackChance(damageTaken, structure, factor) {
    if (structure <= 0) return 1;
    const chance = (damageTaken / structure) * factor;
    
    return Math.min(1, Math.max(0, chance));
}

// Rolls the dice. `random` returns a number in [0, 1) (Math.random in the game, a fixed value in tests).
export function rollCrack(chance, random) {
    return random() < chance;
}
