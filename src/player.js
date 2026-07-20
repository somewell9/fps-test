import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { weapons } from './weapons.js';

export const player = {
  pos: new THREE.Vector3(0, 5, 0),
  vel: new THREE.Vector3(0, 0, 0),
  yaw: 0, pitch: 0,
  onGround: false, hp: 100, 
  weapons: weapons.map(w => ({ clip: w.clipSize, reserve: w.reserveMax })),
  aiming: false, aimAmt: 0,
  cw: 1,
  cooldown: 0, weaponKick: 0, muzzle: 0, reloading: false, reloadTimer: 0
};
