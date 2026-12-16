import Phaser from 'phaser';

export class BattleScene extends Phaser.Scene {
    constructor() {
        super('BattleScene');
    }

    create() {
        const { width, height} = this.scale;
        this.add.circle(width / 2, height / 2, 80, 0x66ffee);
    }
}