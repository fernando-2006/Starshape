import Phaser from 'phaser';
import { BattleScene } from './scenes/BattleScene.js';

new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    backgroundColor: '#080818',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 720,
        height: 1280,
    },
    scene: [BattleScene],
});