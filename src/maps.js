import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

function createTex(w, h, func) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tctx = c.getContext('2d'); const img = tctx.createImageData(w, h);
  func(img.data, w, h); tctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const rnd = (a, b) => a + Math.random() * (b - a);

const texGrass = createTex(64, 64, (d) => {
  for(let i=0; i<d.length; i+=4) { d[i]=40+rnd(-10,10); d[i+1]=100+rnd(-20,20); d[i+2]=30+rnd(-10,10); d[i+3]=255; }
});
const texAsphalt = createTex(64, 64, (d) => {
  for(let i=0; i<d.length; i+=4) { let c = 60+rnd(-10,10); d[i]=c; d[i+1]=c; d[i+2]=c; d[i+3]=255; }
});
const texOfficeFloor = createTex(64, 64, (d) => {
  for(let y=0; y<64; y++) for(let x=0; x<64; x++) {
    let c = 200;
    if (x%16===0 || y%16===0) c = 150;
    const i = (y*64 + x)*4; d[i]=c; d[i+1]=c; d[i+2]=c; d[i+3]=255;
  }
});
const texSewerWall = createTex(64, 64, (d) => {
  for(let y=0; y<64; y++) for(let x=0; x<64; x++) {
    let r=50+rnd(-10,10), g=60+rnd(-10,10), b=40+rnd(-10,10);
    if(y%16===0 || (y<32&&x%16===0) || (y>=32&&(x+8)%16===0)) { r*=0.5; g*=0.5; b*=0.5; }
    const i = (y*64+x)*4; d[i]=r; d[i+1]=g; d[i+2]=b; d[i+3]=255;
  }
});
const texHighway = createTex(64, 64, (d) => {
  for(let y=0; y<64; y++) for(let x=0; x<64; x++) {
    let c = 50+rnd(-5,5); 
    // Yellow lines in the middle
    if(x>30 && x<34 && y%16<10) { d[(y*64+x)*4]=200; d[(y*64+x)*4+1]=180; d[(y*64+x)*4+2]=50; d[(y*64+x)*4+3]=255; continue; }
    d[(y*64+x)*4]=c; d[(y*64+x)*4+1]=c; d[(y*64+x)*4+2]=c; d[(y*64+x)*4+3]=255;
  }
});
const texBrick = createTex(64, 64, (d) => {
  for(let y=0; y<64; y++) for(let x=0; x<64; x++) {
    let r=180+rnd(-20,20), g=80+rnd(-10,10), b=60+rnd(-10,10);
    if(y%16===0 || (y<32&&x%32===0) || (y>=32&&(x+16)%32===0)) { r*=0.6; g*=0.6; b*=0.6; }
    const i = (y*64+x)*4; d[i]=r; d[i+1]=g; d[i+2]=b; d[i+3]=255;
  }
});

const mapTextures = {
  grass: new THREE.MeshStandardMaterial({ map: texGrass, roughness: 0.9, metalness: 0 }),
  asphalt: new THREE.MeshStandardMaterial({ map: texAsphalt, roughness: 0.8, metalness: 0 }),
  officeFloor: new THREE.MeshStandardMaterial({ map: texOfficeFloor, roughness: 0.5, metalness: 0 }),
  sewerWall: new THREE.MeshStandardMaterial({ map: texSewerWall, roughness: 0.9, metalness: 0 }),
  highway: new THREE.MeshStandardMaterial({ map: texHighway, roughness: 0.8, metalness: 0 }),
  brick: new THREE.MeshStandardMaterial({ map: texBrick, roughness: 0.9, metalness: 0 })
};

export function generateRandomMap(scene, mapRoot, staticBoxes, envMeshes, mats, elevators, createLowPolyHouse, createLowPolyCrate, createLowPolyTree, createLowPolyBarrel, forcedMapType) {
  function addBlock(x, y, z, w, h, d, matNameOrMaterial) {
    let mat = typeof matNameOrMaterial === 'string' ? mats[matNameOrMaterial] : matNameOrMaterial;
    if (!mat) mat = mats.wall; // fallback
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true; mesh.receiveShadow = true;
    mapRoot.add(mesh);
    staticBoxes.push(new THREE.Box3().setFromObject(mesh));
    envMeshes.push(mesh);
    return mesh;
  }
  
  function createElevator(x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(4, 0.5, 4), mats.metal);
    mesh.position.set(x, y, z);
    mesh.castShadow = true; mesh.receiveShadow = true;
    mapRoot.add(mesh);
    envMeshes.push(mesh);
    const el = { mesh, box: new THREE.Box3(), minY: 0.25, maxY: 11.75, dir: 1, speed: 4 };
    elevators.push(el);
    return el;
  }

  const mapTypes = ['city', 'forest', 'office', 'sewer', 'highway', 'university', 'training'];
  const mapType = (forcedMapType && forcedMapType !== 'random') ? forcedMapType : mapTypes[Math.floor(Math.random() * mapTypes.length)];
  
  // Base outer walls
  addBlock(0, 5, -50, 100, 10, 1, 'wallLarge'); 
  addBlock(0, 5, 50, 100, 10, 1, 'wallLarge');
  addBlock(-50, 5, 0, 1, 10, 100, 'wallLarge');
  addBlock(50, 5, 0, 1, 10, 100, 'wallLarge');
  
  scene.fog.near = 10;
  scene.fog.far = 80;

  if (mapType === 'highway') {
    scene.fog.color.set('#223344');
    scene.background.set('#223344');
    scene.fog.near = 20;
    
    // Main highway
    addBlock(0, -0.5, 0, 40, 1, 100, mapTextures.highway);
    
    // Side dirt/grass
    addBlock(-35, -0.5, 0, 30, 1, 100, mapTextures.grass);
    addBlock(35, -0.5, 0, 30, 1, 100, mapTextures.grass);
    
    // Overpass
    addBlock(0, 8, 0, 100, 2, 20, mapTextures.asphalt);
    // Pillars for overpass
    addBlock(-15, 4, -8, 2, 8, 2, 'metal');
    addBlock(15, 4, -8, 2, 8, 2, 'metal');
    addBlock(-15, 4, 8, 2, 8, 2, 'metal');
    addBlock(15, 4, 8, 2, 8, 2, 'metal');
    
    // Cars (crates as placeholder for blocked traffic)
    for(let i=0; i<30; i++) {
      let cx = rnd(-18, 18), cz = rnd(-40, 40);
      if (Math.hypot(cx, cz) < 10) continue;
      addBlock(cx, 1.5, cz, 4, 3, 6, 'crate'); // Fake car
    }
    
  } else if (mapType === 'university') {
    scene.fog.color.set('#b0c4de');
    scene.background.set('#b0c4de');
    
    // Courtyard grass
    addBlock(0, -0.5, 0, 100, 1, 100, mapTextures.grass);
    
    // Concrete pathways
    addBlock(0, -0.4, 0, 20, 1, 100, 'floorLarge');
    addBlock(0, -0.4, 0, 100, 1, 20, 'floorLarge');
    
    // University buildings
    // Main Hall
    addBlock(0, 5, -35, 40, 10, 20, mapTextures.brick);
    // Left Wing
    addBlock(-35, 4, -20, 20, 8, 30, mapTextures.brick);
    // Right Wing
    addBlock(35, 4, -20, 20, 8, 30, mapTextures.brick);
    // Library
    addBlock(-30, 6, 30, 30, 12, 30, mapTextures.brick);
    
    // Trees in the courtyard
    for(let i=0; i<40; i++) {
      let cx = rnd(-40, 40), cz = rnd(-40, 40);
      // Avoid pathways and buildings
      if (Math.abs(cx) < 12 || Math.abs(cz) < 12) continue;
      if (cz < -10) continue;
      if (cx < -10 && cz > 10) continue;
      
      const tree = createLowPolyTree();
      tree.group.position.set(cx, 0, cz);
      mapRoot.add(tree.group);
      const trunkBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3, 0.5));
      trunkBox.position.set(cx, 1.5, cz);
      staticBoxes.push(new THREE.Box3().setFromObject(trunkBox));
    }
    
    // Benches
    for(let i=0; i<10; i++) {
      let cx = (Math.random() > 0.5 ? 1 : -1) * rnd(12, 18);
      let cz = rnd(0, 40);
      addBlock(cx, 0.5, cz, 3, 1, 1, 'wall'); // Bench
    }
  } else if (mapType === 'city') {
    scene.fog.color.set('#7a8a9a');
    scene.background.set('#7a8a9a');
    addBlock(0, -0.5, 0, 100, 1, 100, mapTextures.asphalt);
    
    // City blocks
    for(let x=-30; x<=30; x+=30) {
      for(let z=-30; z<=30; z+=30) {
        if(Math.hypot(x,z) < 10) continue; // Keep center clear
        addBlock(x, 4, z, 15, 8, 15, 'wallLarge'); // Building
        if(Math.random() > 0.5) addBlock(x, 10, z, 10, 4, 10, 'wallLarge'); // 2nd floor
      }
    }
    
    // Alleys props
    for(let i=0; i<20; i++) {
      let cx = rnd(-40, 40), cz = rnd(-40, 40);
      if (Math.hypot(cx, cz) < 10) continue;
      const barrel = createLowPolyBarrel();
      barrel.group.position.set(cx, 0, cz);
      barrel.group.updateMatrixWorld(true);
      mapRoot.add(barrel.group);
      staticBoxes.push(barrel.box.applyMatrix4(barrel.group.matrixWorld));
      envMeshes.push(...barrel.group.children);
    }
  } else if (mapType === 'forest') {
    scene.fog.color.set('#aaccbb');
    scene.background.set('#aaccbb');
    addBlock(0, -0.5, 0, 100, 1, 100, mapTextures.grass);
    
    // Dense trees
    for(let i=0; i<100; i++) {
      let cx = rnd(-45, 45), cz = rnd(-45, 45);
      if (Math.hypot(cx, cz) < 8) continue;
      
      if(Math.random() > 0.1) {
        const tree = createLowPolyTree();
        tree.group.position.set(cx, 0, cz);
        const scale = rnd(0.8, 1.5);
        tree.group.scale.set(scale, scale, scale);
        mapRoot.add(tree.group);
        const trunkBox = new THREE.Mesh(new THREE.BoxGeometry(0.5*scale, 3*scale, 0.5*scale));
        trunkBox.position.set(cx, 1.5*scale, cz);
        staticBoxes.push(new THREE.Box3().setFromObject(trunkBox));
      } else {
        const h = createLowPolyHouse();
        h.group.position.set(cx, 0, cz);
        h.group.rotation.y = rnd(0, Math.PI*2);
        h.group.updateMatrixWorld(true);
        mapRoot.add(h.group);
        staticBoxes.push(h.box.applyMatrix4(h.group.matrixWorld));
        envMeshes.push(...h.group.children);
      }
    }
  } else if (mapType === 'office') {
    scene.fog.color.set('#dddddd');
    scene.background.set('#dddddd');
    scene.fog.far = 40;
    addBlock(0, -0.5, 0, 100, 1, 100, mapTextures.officeFloor);
    
    // Cubicles and rooms
    for(let x=-40; x<=40; x+=20) {
      for(let z=-40; z<=40; z+=20) {
        if(Math.hypot(x,z) < 10) continue;
        // Office desk walls
        addBlock(x, 1.5, z, 12, 3, 0.5, 'wall');
        addBlock(x+6, 1.5, z+3, 0.5, 3, 6, 'wall');
        addBlock(x-6, 1.5, z+3, 0.5, 3, 6, 'wall');
      }
    }
    // Middle big meeting room
    addBlock(0, 2.5, -20, 20, 5, 1, 'wallLarge');
  } else if (mapType === 'sewer') {
    scene.fog.color.set('#112211');
    scene.background.set('#112211');
    scene.fog.near = 5;
    scene.fog.far = 30; // Very dark
    addBlock(0, -0.5, 0, 100, 1, 100, mapTextures.sewerWall);
    
    // Tunnels and walkways
    for(let x=-30; x<=30; x+=20) {
      addBlock(x, 3, 0, 4, 6, 100, mapTextures.sewerWall); // Pillars
    }
    // High walkways
    addBlock(-20, 4.5, -35, 10, 1, 10, 'metal');
    addBlock(20, 4.5, -35, 10, 1, 10, 'metal');
    addBlock(0, 4.5, -35, 40, 1, 4, 'metal');
    
    const el = createElevator(0, 0.25, -25);
    el.maxY = 4.75;
    
    for(let i=0; i<40; i++) {
      let cx = rnd(-40, 40), cz = rnd(-40, 40);
      if (Math.hypot(cx, cz) < 10) continue;
      addBlock(cx, 1, cz, 2, 2, 2, 'crate');
    }
  } else {
    // Original training map
    scene.fog.color.set('#87ceeb');
    scene.background.set('#87ceeb');
    addBlock(0, -0.5, 0, 100, 1, 100, 'floorLarge');
    
    addBlock(0, 1.5, 0, 20, 3, 20, 'wallLarge');
    addBlock(0, 0.25, 11, 8, 0.5, 2, 'wall');
    addBlock(0, 0.5, 13, 8, 1.0, 2, 'wall');
    addBlock(0, 0.75, 15, 8, 1.5, 2, 'wall');
    addBlock(0, 1.0, 17, 8, 2.0, 2, 'wall');
    addBlock(0, 1.25, 19, 8, 2.5, 2, 'wall');

    addBlock(-30, 0.25, 0, 10, 0.5, 40, 'floor'); 
    addBlock(-35.5, 2.5, 0, 1, 4, 40, 'wall'); 
    addBlock(-24.5, 2.5, 0, 1, 4, 40, 'wall');
    addBlock(-30, 4.75, 0, 12, 0.5, 40, 'wallLarge'); 
    addBlock(-30, 0.125, 20.5, 10, 0.25, 1, 'wall'); 

    const el1 = createElevator(25, 0.25, -25);
    const el2 = createElevator(-25, 0.25, -25);
    el2.dir = -1;

    addBlock(25, 11.5, -35, 10, 1, 10, 'floor');
    addBlock(-25, 11.5, -35, 10, 1, 10, 'floor');
    addBlock(0, 11.5, -35, 40, 1, 4, 'floor'); 

    const h1 = createLowPolyHouse();
    h1.group.position.set(-15, 0, -25);
    h1.group.updateMatrixWorld(true);
    mapRoot.add(h1.group);
    staticBoxes.push(h1.box.applyMatrix4(h1.group.matrixWorld));
    envMeshes.push(...h1.group.children);

    const h2 = createLowPolyHouse();
    h2.group.position.set(15, 0, 25);
    h2.group.updateMatrixWorld(true);
    mapRoot.add(h2.group);
    staticBoxes.push(h2.box.applyMatrix4(h2.group.matrixWorld));
    envMeshes.push(...h2.group.children);

    for(let i=0; i<40; i++) {
      let cx = rnd(-40, 40), cz = rnd(-40, 40);
      if (Math.hypot(cx, cz) < 5) continue;
      if (Math.random() > 0.6) {
        const crate = createLowPolyCrate();
        crate.group.position.set(cx, 0, cz);
        crate.group.updateMatrixWorld(true);
        mapRoot.add(crate.group);
        staticBoxes.push(crate.box.applyMatrix4(crate.group.matrixWorld));
        envMeshes.push(...crate.group.children);
        
        if (Math.random() > 0.5) {
          const crate2 = createLowPolyCrate();
          crate2.group.position.set(cx, 2, cz);
          crate2.group.updateMatrixWorld(true);
          mapRoot.add(crate2.group);
          staticBoxes.push(crate2.box.applyMatrix4(crate2.group.matrixWorld));
          envMeshes.push(...crate2.group.children);
        }
      } else if (Math.random() > 0.3) {
        const tree = createLowPolyTree();
        tree.group.position.set(cx, 0, cz);
        mapRoot.add(tree.group);
        const trunkBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3, 0.5));
        trunkBox.position.set(cx, 1.5, cz);
        staticBoxes.push(new THREE.Box3().setFromObject(trunkBox));
        envMeshes.push(trunkBox); 
      } else {
        const barrel = createLowPolyBarrel();
        barrel.group.position.set(cx, 0, cz);
        barrel.group.updateMatrixWorld(true);
        mapRoot.add(barrel.group);
        staticBoxes.push(barrel.box.applyMatrix4(barrel.group.matrixWorld));
        envMeshes.push(...barrel.group.children);
      }
    }
  }
  
  return mapType;
}
