import Phaser from 'phaser';
import { FighterEntity } from '../entities/FighterEntity.js'
import { ATTACKS } from '../effects/attacks.js';
import { BATTLE as BATTLE_CONFIG } from '../config/battle.js';

export class BattleScene extends Phaser.Scene {
    constructor() {
        super('BattleScene');
    }

    create() {
        const { width, height} = this.scale;

        // Builds player
        this.player = new FighterEntity(this, 0xdfe7ed, 'Player', BATTLE_CONFIG.stats.player);
        this.player.node.setPosition(width * 0.35, height * 0.7);

        // Builds enemy
        this.enemy = new FighterEntity(this, 0xf0e4e4, 'Enemy', BATTLE_CONFIG.stats.enemy);
        this.enemy.node.setPosition(width * 0.65, height * 0.3);

        this.createSpeedButton();
        this.autoAttack();
    }

    // One full round: the player attacks, the enemy replies shortly after the hit, then both rest.
    // The next round only starts once both fighters are back home, so rounds never overlap.
    autoAttack() {
        if (this.player.shattered || this.enemy.shattered) {
            console.log('Battle over');
            return;
        }

        let pending = 2; // attacks still on the move
        const finished = () => {
            pending--;
            if (pending === 0) this.time.delayedCall(BATTLE_CONFIG.autoAttackInterval, () => this.autoAttack());
        };

        this.attack(this.player, this.enemy, finished,
            () => this.time.delayedCall(BATTLE_CONFIG.replyDelay, () => this.attack(this.enemy, this.player, finished)));
    }

    // A dash where the defender recoils and takes damage on contact.
    // Does nothing (but still reports done) if either fighter is shattered.
    // afterHit is optional and runs right after the hit.
    attack(attacker, defender, onDone, afterHit) {
        if (attacker.shattered || defender.shattered) {
            onDone();
            return;
        }

        ATTACKS.dash(this, attacker, defender,
            () => {
                defender.recoilFrom(attacker);
                defender.takeHit(attacker);
                if (afterHit) afterHit();
            },
            onDone);
    }

    // PLACEHOLDER: top-right button that cycles the battle speed (x1 > x2 > x3 > x1).
    createSpeedButton() {
        const { width } = this.scale;
        this.speedIndex = 0;

        const speedUpButton = this.add.text(width - 24, 24, '', {
            fontFamily: 'sans-serif',
            fontSize: '36px',
            color: '#ffffff',
            backgroundColor: '#2a2a4a',
            padding: { x: 18, y: 10 },
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });

        const apply = () => {
            const speed = BATTLE_CONFIG.speeds[this.speedIndex];
            // Delays (time) and animations (tweens) have separate clocks, so scale both.
            this.time.timeScale = speed;
            this.tweens.timeScale = speed;
            speedUpButton.setText(`x${speed}`);
        };

        speedUpButton.on('pointerdown', () => {
            this.speedIndex = (this.speedIndex + 1) % BATTLE_CONFIG.speeds.length;
            apply();
        });

        apply();
    }
}
