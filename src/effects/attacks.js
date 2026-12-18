import Phaser from 'phaser';
import { BATTLE as BATTLE_CONFIG } from '../config/battle.js';

export const ATTACKS = {
    // onHit runs on contact, onDone when the attacker is back home.
    dash(scene, from, to, onHit, onDone) {
        const cfg = BATTLE_CONFIG.dash;

        // Aim from home to home (node to node), so it works even if a fighter is mid-move.
        const dx = to.node.x - from.node.x;
        const dy = to.node.y - from.node.y;
        const distance = Phaser.Math.Distance.Between(from.node.x, from.node.y, to.node.x, to.node.y);

        // Stop where the circles touch.
        const reach = (distance - from.hitboxRadius - to.hitboxRadius) / distance;

        scene.tweens.add({
            targets: from.lunge, // never recoil: that one will belong to hits
            x: dx * reach,
            y: dy * reach,
            duration: cfg.goingDuration,
            ease: cfg.easeOut,
            onComplete: () => {
                onHit();
                scene.tweens.add({
                    targets: from.lunge,
                    x: 0,
                    y: 0,
                    duration: cfg.returningDuration,
                    ease: cfg.easeBack,
                    onComplete: onDone,
                });
            },
        });
    },
};
