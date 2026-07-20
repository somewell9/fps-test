import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

function createCanvasTexture(drawFn, width = 256, height = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

// TEXTURES
const faceTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#d4b595'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#111';
  ctx.fillRect(w*0.2, h*0.4, w*0.2, h*0.2); // left eye
  ctx.fillRect(w*0.6, h*0.4, w*0.2, h*0.2); // right eye
  ctx.fillStyle = '#834';
  ctx.fillRect(w*0.3, h*0.7, w*0.4, h*0.1); // mouth
  ctx.fillStyle = '#111';
  ctx.fillRect(w*0.2, h*0.25, w*0.2, h*0.05); // eyebrow
  ctx.fillRect(w*0.6, h*0.25, w*0.2, h*0.05); // eyebrow
});

const ctBodyTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#223355'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#112244';
  ctx.fillRect(w*0.1, h*0.1, w*0.8, h*0.8); // vest
  ctx.fillStyle = '#334466';
  ctx.fillRect(w*0.2, h*0.3, w*0.2, h*0.2); // pockets
  ctx.fillRect(w*0.6, h*0.3, w*0.2, h*0.2);
  ctx.fillStyle = '#111';
  ctx.fillRect(w*0.2, h*0.1, w*0.1, h*0.15); // radio
});

const tBodyTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#554422'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#443311'; 
  ctx.fillRect(w*0.1, h*0.2, w*0.8, h*0.6); // vest
  ctx.fillStyle = '#665533';
  ctx.fillRect(w*0.3, h*0.3, w*0.4, h*0.15); // pockets
  ctx.fillRect(w*0.3, h*0.5, w*0.4, h*0.15);
});

const zombieTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#445544'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#223322';
  ctx.fillRect(w*0.1, h*0.2, w*0.8, h*0.6); // torn clothes
  ctx.fillStyle = '#aa0000';
  ctx.fillRect(w*0.2, h*0.3, w*0.3, h*0.3); // blood stains
});

const zombieFaceTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#667755'; ctx.fillRect(0, 0, w, h); // pale green skin
  ctx.fillStyle = '#111';
  ctx.fillRect(w*0.2, h*0.4, w*0.2, h*0.2); // left eye
  ctx.fillRect(w*0.6, h*0.4, w*0.2, h*0.2); // right eye
  ctx.fillStyle = '#aa0000'; // bloody mouth
  ctx.fillRect(w*0.3, h*0.7, w*0.4, h*0.15); 
});

const houseTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#ddddcc'; ctx.fillRect(0, 0, w, h);
  // Door
  ctx.fillStyle = '#5c3a21'; ctx.fillRect(w*0.4, h*0.5, w*0.2, h*0.5);
  ctx.fillStyle = '#333'; ctx.fillRect(w*0.56, h*0.75, w*0.02, h*0.05);
  // Windows
  ctx.fillStyle = '#4488aa';
  ctx.fillRect(w*0.1, h*0.3, w*0.2, h*0.3);
  ctx.fillRect(w*0.7, h*0.3, w*0.2, h*0.3);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
  ctx.strokeRect(w*0.1, h*0.3, w*0.2, h*0.3);
  ctx.strokeRect(w*0.7, h*0.3, w*0.2, h*0.3);
  // Window frames
  ctx.beginPath();
  ctx.moveTo(w*0.2, h*0.3); ctx.lineTo(w*0.2, h*0.6);
  ctx.moveTo(w*0.1, h*0.45); ctx.lineTo(w*0.3, h*0.45);
  ctx.moveTo(w*0.8, h*0.3); ctx.lineTo(w*0.8, h*0.6);
  ctx.moveTo(w*0.7, h*0.45); ctx.lineTo(w*0.9, h*0.45);
  ctx.stroke();
  // Brick lines
  ctx.strokeStyle = 'rgba(0,0,0,0.05)'; ctx.lineWidth = 1;
  for(let y=0; y<h; y+=16) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    for(let x=0; x<w; x+=32) {
      let ox = (y%32 === 0) ? 16 : 0;
      ctx.beginPath(); ctx.moveTo(x+ox, y); ctx.lineTo(x+ox, y+16); ctx.stroke();
    }
  }
}, 512, 512);

const roofTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#883333'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#551111'; ctx.lineWidth = 2;
  for(let y=0; y<h; y+=32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    for(let x=0; x<w; x+=48) {
      let ox = (y%64 === 0) ? 24 : 0;
      ctx.beginPath(); ctx.moveTo(x+ox, y); ctx.lineTo(x+ox, y+32); ctx.stroke();
    }
  }
}, 512, 512);

const leavesTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#3b6641'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2a4a2f';
  for(let i=0; i<150; i++) {
    ctx.beginPath();
    ctx.arc(Math.random()*w, Math.random()*h, Math.random()*20+5, 0, Math.PI*2);
    ctx.fill();
  }
});

const woodTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#6b4a2c'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#4a3219'; ctx.lineWidth = 2;
  for(let i=0; i<30; i++) {
    ctx.beginPath();
    let y = Math.random()*h;
    ctx.moveTo(0, y); ctx.lineTo(w, y + (Math.random()-0.5)*20);
    ctx.stroke();
  }
});

const barrelTex = createCanvasTexture((ctx, w, h) => {
  ctx.fillStyle = '#aa2222'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#222'; 
  ctx.fillRect(0, h*0.2, w, h*0.05);
  ctx.fillRect(0, h*0.75, w, h*0.05);
  ctx.fillStyle = '#ffaa00'; 
  ctx.fillRect(w*0.4, h*0.4, w*0.2, h*0.2);
  ctx.fillStyle = '#000';
  ctx.font = '30px Arial';
  ctx.fillText('☢', w*0.42, h*0.55);
});

export function createLowPolyWeapon(type) {
  const group = new THREE.Group();
  const matDark = new THREE.MeshStandardMaterial({color: 0x111111, roughness: 0.8});
  const matBody = new THREE.MeshStandardMaterial({color: 0x222222, roughness: 0.7});
  const matMetal = new THREE.MeshStandardMaterial({color: 0x555555, roughness: 0.5, metalness: 0.8});
  const matLens = new THREE.MeshStandardMaterial({color: 0x114488, roughness: 0.1, metalness: 0.9});
  
  const matFlash = new THREE.MeshBasicMaterial({color: 0xffaa00, side: THREE.DoubleSide});
  const muzzleFlash = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.15), matFlash);
  muzzleFlash.visible = false;
  group.add(muzzleFlash);
  
  if (type === 'GLOCK 18') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.2), matMetal);
    barrel.position.set(0, 0.05, -0.05);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matBody);
    grip.position.set(0, -0.02, 0.02);
    grip.rotation.x = Math.PI / 10;
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.02), matDark);
    trigger.position.set(0, 0.02, -0.01);
    group.add(barrel, grip, trigger);
    muzzleFlash.position.set(0, 0.05, -0.16);
  } else if (type === 'M4A1') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.5), matMetal);
    barrel.position.set(0, 0.05, -0.2);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.3), matBody);
    body.position.set(0, 0.05, 0);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matDark);
    grip.position.set(0, -0.05, 0.05);
    grip.rotation.x = Math.PI / 10;
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.2), matBody);
    stock.position.set(0, 0.02, 0.2);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.08), matMetal);
    mag.position.set(0, -0.05, -0.05);
    mag.rotation.x = -Math.PI / 10;
    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.02), matDark);
    sight.position.set(0, 0.12, 0.05);
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.02), matDark);
    trigger.position.set(0, -0.01, 0.02);
    group.add(barrel, body, grip, stock, mag, sight, trigger);
    muzzleFlash.position.set(0, 0.05, -0.46);
    muzzleFlash.scale.set(1.5, 1.5, 1.5);
  } else if (type === 'AWP') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.7), matMetal);
    barrel.position.set(0, 0.05, -0.3);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.4), new THREE.MeshStandardMaterial({color: 0x3a4a3a, roughness: 0.9}));
    body.position.set(0, 0.05, 0);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.25), matDark);
    stock.position.set(0, 0.03, 0.25);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), [matDark, matLens, matDark]);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.12, -0.05);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matDark);
    grip.position.set(0, -0.02, 0.1);
    grip.rotation.x = Math.PI / 8;
    const bipod = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.01), matMetal);
    bipod.position.set(0, 0.01, -0.15);
    group.add(barrel, body, stock, scope, grip, bipod);
    muzzleFlash.position.set(0, 0.05, -0.66);
    muzzleFlash.scale.set(2, 2, 2);
  }
  
  return { group, muzzleFlash };
}

export function createLowPolyCharacter(colorBody = 0x223355) {
  const group = new THREE.Group();
  
  const isCT = colorBody === 0x223355;
  const matBody = new THREE.MeshStandardMaterial({map: isCT ? ctBodyTex : tBodyTex, roughness: 0.8});
  const matSkin = new THREE.MeshStandardMaterial({color: 0xd4b595, roughness: 0.6});
  const matFace = new THREE.MeshStandardMaterial({map: faceTex, roughness: 0.6});
  const headMats = [matSkin, matSkin, matSkin, matSkin, matFace, matSkin]; // Face is front (pz)
  
  const matDark = new THREE.MeshStandardMaterial({color: 0x111111, roughness: 0.8});
  
  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.3), matBody);
  torso.position.y = 0.85;
  torso.castShadow = true;
  
  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), headMats);
  head.position.y = 1.4;
  head.castShadow = true;
  
  // Legs
  const legGeo = new THREE.BoxGeometry(0.25, 0.5, 0.25);
  const legL = new THREE.Mesh(legGeo, matDark);
  legL.position.set(-0.175, 0.25, 0);
  legL.castShadow = true;
  
  const legR = new THREE.Mesh(legGeo, matDark);
  legR.position.set(0.175, 0.25, 0);
  legR.castShadow = true;
  
  // Arms
  const armGeo = new THREE.BoxGeometry(0.2, 0.6, 0.2);
  const armL = new THREE.Mesh(armGeo, matBody);
  armL.position.set(-0.4, 0.8, 0);
  armL.castShadow = true;
  
  const armR = new THREE.Mesh(armGeo, matBody);
  armR.position.set(0.4, 0.8, 0);
  armR.castShadow = true;
  
  // Gun placeholder
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.6), matDark);
  gun.position.set(0, -0.2, 0.2);
  armR.add(gun);
  armR.rotation.x = -Math.PI / 2; // Aiming forward
  
  group.add(torso);
  group.add(head);
  group.add(legL);
  group.add(legR);
  group.add(armL);
  group.add(armR);
  
  // Bounding box dimensions roughly 0.6 x 1.6 x 0.4
  return { group, head, torso, legL, legR, armL, armR };
}

export function createZombieModel() {
  const group = new THREE.Group();
  
  const matBody = new THREE.MeshStandardMaterial({map: zombieTex, roughness: 0.8});
  const matSkin = new THREE.MeshStandardMaterial({color: 0x667755, roughness: 0.6});
  const matFace = new THREE.MeshStandardMaterial({map: zombieFaceTex, roughness: 0.6});
  const headMats = [matSkin, matSkin, matSkin, matSkin, matFace, matSkin]; // Face is front (pz)
  
  const matDark = new THREE.MeshStandardMaterial({color: 0x111111, roughness: 0.8});
  
  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.3), matBody);
  torso.position.y = 0.85;
  torso.castShadow = true;
  
  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), headMats);
  head.position.y = 1.4;
  head.castShadow = true;
  
  // Legs
  const legGeo = new THREE.BoxGeometry(0.25, 0.5, 0.25);
  const legL = new THREE.Mesh(legGeo, matDark);
  legL.position.set(-0.175, 0.25, 0);
  legL.castShadow = true;
  
  const legR = new THREE.Mesh(legGeo, matDark);
  legR.position.set(0.175, 0.25, 0);
  legR.castShadow = true;
  
  // Arms (reaching forward)
  const armGeo = new THREE.BoxGeometry(0.2, 0.6, 0.2);
  const armL = new THREE.Mesh(armGeo, matBody);
  armL.position.set(-0.4, 0.8, 0.2);
  armL.rotation.x = -Math.PI / 2 + 0.2;
  armL.castShadow = true;
  
  const armR = new THREE.Mesh(armGeo, matBody);
  armR.position.set(0.4, 0.8, 0.2);
  armR.rotation.x = -Math.PI / 2 + 0.2;
  armR.castShadow = true;
  
  group.add(torso);
  group.add(head);
  group.add(legL);
  group.add(legR);
  group.add(armL);
  group.add(armR);
  
  return { group, head, torso, legL, legR, armL, armR };
}

export function createLowPolyBarrel() {
  const group = new THREE.Group();
  const matBarrel = new THREE.MeshStandardMaterial({map: barrelTex, roughness: 0.7});
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 16), matBarrel);
  barrel.position.y = 0.6;
  barrel.castShadow = true;
  barrel.receiveShadow = true;
  group.add(barrel);
  return { group, box: new THREE.Box3().setFromObject(barrel) };
}

export function createLowPolyCrate() {
  const group = new THREE.Group();
  const matCrate = new THREE.MeshStandardMaterial({map: woodTex, roughness: 0.9});
  const crateBox = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), matCrate);
  crateBox.position.y = 1;
  crateBox.castShadow = true;
  crateBox.receiveShadow = true;
  
  // Add some simple details (wooden planks outline)
  const edges = new THREE.EdgesGeometry(crateBox.geometry);
  const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({color: 0x5c3a21}));
  crateBox.add(line);
  
  group.add(crateBox);
  return { group, box: new THREE.Box3().setFromObject(crateBox) };
}
export function createLowPolyHouse() {
  const group = new THREE.Group();
  
  const matWall = new THREE.MeshStandardMaterial({map: houseTex, roughness: 0.9});
  const matWallSide = new THREE.MeshStandardMaterial({color: 0xddddcc, roughness: 0.9});
  const wallMats = [matWall, matWall, matWallSide, matWallSide, matWall, matWall]; 
  const matRoof = new THREE.MeshStandardMaterial({map: roofTex, roughness: 0.8});
  
  const houseBox = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 6), wallMats);
  houseBox.position.y = 2;
  houseBox.castShadow = true;
  houseBox.receiveShadow = true;
  
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5, 3, 4, 4), matRoof);
  roof.position.y = 5.5;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  
  group.add(houseBox);
  group.add(roof);
  
  return { group, box: new THREE.Box3().setFromObject(houseBox) };
}
export function createLowPolyTree() {
  const group = new THREE.Group();
  
  const matTrunk = new THREE.MeshStandardMaterial({map: woodTex, roughness: 0.9});
  const matLeaves = new THREE.MeshStandardMaterial({map: leavesTex, roughness: 0.8, flatShading: true});
  
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 1.5, 8), matTrunk);
  trunk.position.y = 0.75;
  trunk.castShadow = true;
  
  const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 0), matLeaves);
  leaves.position.y = 2.0;
  leaves.castShadow = true;
  leaves.rotation.set(Math.random(), Math.random(), Math.random());
  
  group.add(trunk);
  group.add(leaves);
  
  return { group };
}

/* === BACKUP (OLD STYLE) ===

export function createLowPolyWeapon_OLD(type) {
  // Original solid colors
  const group = new THREE.Group();
  const matDark = new THREE.MeshStandardMaterial({color: 0x111111, roughness: 0.8});
  const matBody = new THREE.MeshStandardMaterial({color: 0x222222, roughness: 0.7});
  const matMetal = new THREE.MeshStandardMaterial({color: 0x555555, roughness: 0.5, metalness: 0.8});
  const matFlash = new THREE.MeshBasicMaterial({color: 0xffaa00, side: THREE.DoubleSide});
  const muzzleFlash = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.15), matFlash);
  muzzleFlash.visible = false;
  group.add(muzzleFlash);
  
  if (type === 'GLOCK 18') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.2), matDark);
    barrel.position.set(0, 0.05, -0.05);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matBody);
    grip.position.set(0, -0.02, 0.02);
    grip.rotation.x = Math.PI / 10;
    group.add(barrel, grip);
    muzzleFlash.position.set(0, 0.05, -0.16);
  } else if (type === 'M4A1') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.5), matDark);
    barrel.position.set(0, 0.05, -0.2);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.3), matBody);
    body.position.set(0, 0.05, 0);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matDark);
    grip.position.set(0, -0.05, 0.05);
    grip.rotation.x = Math.PI / 10;
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.2), matBody);
    stock.position.set(0, 0.02, 0.2);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.08), matDark);
    mag.position.set(0, -0.05, -0.05);
    mag.rotation.x = -Math.PI / 10;
    group.add(barrel, body, grip, stock, mag);
    muzzleFlash.position.set(0, 0.05, -0.46);
    muzzleFlash.scale.set(1.5, 1.5, 1.5);
  } else if (type === 'AWP') {
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.7), matDark);
    barrel.position.set(0, 0.05, -0.3);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.4), new THREE.MeshStandardMaterial({color: 0x3a4a3a, roughness: 0.9}));
    body.position.set(0, 0.05, 0);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.25), matDark);
    stock.position.set(0, 0.03, 0.25);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), matDark);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.12, -0.05);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.05), matDark);
    grip.position.set(0, -0.02, 0.1);
    grip.rotation.x = Math.PI / 8;
    group.add(barrel, body, stock, scope, grip);
    muzzleFlash.position.set(0, 0.05, -0.66);
    muzzleFlash.scale.set(2, 2, 2);
  }
  return { group, muzzleFlash };
}

export function createLowPolyCharacter_OLD(colorBody = 0x223355) {
  const group = new THREE.Group();
  const matBody = new THREE.MeshStandardMaterial({color: colorBody, roughness: 0.7});
  const matSkin = new THREE.MeshStandardMaterial({color: 0xd4b595, roughness: 0.6});
  const matDark = new THREE.MeshStandardMaterial({color: 0x111111, roughness: 0.8});
  
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.3), matBody);
  torso.position.y = 0.85; torso.castShadow = true;
  
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), matSkin);
  head.position.y = 1.4; head.castShadow = true;
  
  const legGeo = new THREE.BoxGeometry(0.25, 0.5, 0.25);
  const legL = new THREE.Mesh(legGeo, matDark); legL.position.set(-0.175, 0.25, 0); legL.castShadow = true;
  const legR = new THREE.Mesh(legGeo, matDark); legR.position.set(0.175, 0.25, 0); legR.castShadow = true;
  
  const armGeo = new THREE.BoxGeometry(0.2, 0.6, 0.2);
  const armL = new THREE.Mesh(armGeo, matBody); armL.position.set(-0.4, 0.8, 0); armL.castShadow = true;
  const armR = new THREE.Mesh(armGeo, matBody); armR.position.set(0.4, 0.8, 0); armR.castShadow = true;
  
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.6), matDark);
  gun.position.set(0, -0.2, 0.2); armR.add(gun); armR.rotation.x = -Math.PI / 2;
  
  group.add(torso, head, legL, legR, armL, armR);
  return { group, head, torso, legL, legR, armL, armR };
}

export function createLowPolyBarrel_OLD() {
  const group = new THREE.Group();
  const matBarrel = new THREE.MeshStandardMaterial({color: 0xaa2222, roughness: 0.7});
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 8), matBarrel);
  barrel.position.y = 0.6; barrel.castShadow = true; barrel.receiveShadow = true;
  group.add(barrel);
  return { group, box: new THREE.Box3().setFromObject(barrel) };
}

export function createLowPolyCrate_OLD() {
  const group = new THREE.Group();
  const matCrate = new THREE.MeshStandardMaterial({color: 0x8b5a2b, roughness: 0.9});
  const crateBox = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), matCrate);
  crateBox.position.y = 1; crateBox.castShadow = true; crateBox.receiveShadow = true;
  const edges = new THREE.EdgesGeometry(crateBox.geometry);
  const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({color: 0x5c3a21}));
  crateBox.add(line);
  group.add(crateBox);
  return { group, box: new THREE.Box3().setFromObject(crateBox) };
}

export function createLowPolyHouse_OLD() {
  const group = new THREE.Group();
  const matWall = new THREE.MeshStandardMaterial({color: 0xddddcc, roughness: 0.9});
  const matRoof = new THREE.MeshStandardMaterial({color: 0x883333, roughness: 0.8});
  const houseBox = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 6), matWall);
  houseBox.position.y = 2; houseBox.castShadow = true; houseBox.receiveShadow = true;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5, 3, 4), matRoof);
  roof.position.y = 5.5; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
  group.add(houseBox, roof);
  return { group, box: new THREE.Box3().setFromObject(houseBox) };
}

export function createLowPolyTree_OLD() {
  const group = new THREE.Group();
  const matTrunk = new THREE.MeshStandardMaterial({color: 0x4a3b2c, roughness: 0.9});
  const matLeaves = new THREE.MeshStandardMaterial({color: 0x3b6641, roughness: 0.8, flatShading: true});
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 1.5, 5), matTrunk);
  trunk.position.y = 0.75; trunk.castShadow = true;
  const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 0), matLeaves);
  leaves.position.y = 2.0; leaves.castShadow = true; leaves.rotation.set(Math.random(), Math.random(), Math.random());
  group.add(trunk, leaves);
  return { group };
}
*/


