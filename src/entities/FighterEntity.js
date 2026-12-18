import Phaser from 'phaser';
import { BATTLE as BATTLE_CONFIG } from '../config/battle.js';
import { crackChance, rollCrack } from '../core/crack.js';

// Each container has ONE job, so two animations never fight over the same x and y:
//   node     where the fighter is in the world
//   lunge    moved only by its own attacks
//   recoil   moved and squashed only by hits it takes
export class FighterEntity {
  constructor(scene, color, name, stats) {
    this.scene = scene;
    this.color = color;
    this.name = name;

    this.damage = stats.damage;       // damage dealt per hit
    this.structure = stats.structure; // higher = harder to crack
    this.damageTaken = 0;             // accumulated, raises the crack chance
    this.cracks = 0;
    this.shattered = false;

    this.hitboxRadius = 80;
    this.visualRadius = 80;
    this.core = this.scene.add.circle(0, 0, this.visualRadius, this.color);

    this.node = scene.add.container(0, 0);
    this.lunge = scene.add.container(0, 0);
    this.recoil = scene.add.container(0, 0);

    this.node.add(this.lunge);
    this.lunge.add(this.recoil);
    this.recoil.add(this.core);
  }

  // Applies the attacker's damage, then rolls for a crack. The last crack shatters the fighter.
  takeHit(attacker, random = Math.random) {
    const cfg = BATTLE_CONFIG.crack;

    this.damageTaken += attacker.damage;
    const chance = crackChance(this.damageTaken, this.structure, cfg.factor);
    console.log(`${this.name} took ${attacker.damage} (total ${this.damageTaken}), crack chance ${(chance * 100).toFixed(1)}%`);

    if (!rollCrack(chance, random)) return;

    this.cracks++;
    console.log(`${this.name} CRACKED (${this.cracks}/${cfg.maxCracks})`);

    if (this.cracks >= cfg.maxCracks) {
      this.shattered = true;
      console.log(`${this.name} SHATTERED`);
    }
  }

  // Squash and push away from the attacker, then spring back home.
  recoilFrom(attacker) {
    const cfg = BATTLE_CONFIG.recoil;
    const direction = Phaser.Math.Angle.Between(attacker.node.x, attacker.node.y, this.node.x, this.node.y);

    // A new hit restarts the reaction instead of stacking on a running one.
    this.scene.tweens.killTweensOf(this.recoil);
    this.recoil.setScale(cfg.squashX, cfg.squashY);

    this.scene.tweens.add({
      targets: this.recoil,
      x: Math.cos(direction) * cfg.push,
      y: Math.sin(direction) * cfg.push,
      duration: cfg.pushDuration,
      ease: cfg.pushEase,
      onComplete: () => this.scene.tweens.add({
        targets: this.recoil,
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: cfg.returnDuration,
        ease: cfg.returnEase,
      }),
    });
  }
}
