import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function resolveCollision(ent, axis, moveDir, customBoxes) {
  let pb = new THREE.Box3(
    new THREE.Vector3(ent.pos.x - 0.3, ent.pos.y, ent.pos.z - 0.3),
    new THREE.Vector3(ent.pos.x + 0.3, ent.pos.y + 1.6, ent.pos.z + 0.3)
  );
  
  for (const b of customBoxes) {
    if (pb.intersectsBox(b)) {
      if (axis === 'y') {
        if (moveDir < 0) { ent.pos.y = b.max.y; ent.vel.y = 0; ent.onGround = true; }
        else if (moveDir > 0) { ent.pos.y = b.min.y - 1.601; ent.vel.y = 0; }
      } else {
        if (b.max.y - ent.pos.y <= 0.6 && ent.pos.y >= b.min.y - 0.1) {
          ent.pos.y = b.max.y; continue;
        }
        if (axis === 'x') {
          if (moveDir > 0) ent.pos.x = b.min.x - 0.301;
          else ent.pos.x = b.max.x + 0.301;
        }
        if (axis === 'z') {
          if (moveDir > 0) ent.pos.z = b.min.z - 0.301;
          else ent.pos.z = b.max.z + 0.301;
        }
      }
      pb.min.set(ent.pos.x - 0.3, ent.pos.y, ent.pos.z - 0.3);
      pb.max.set(ent.pos.x + 0.3, ent.pos.y + 1.6, ent.pos.z + 0.3);
    }
  }
}

export function lineClear(p1, p2, envMeshes, raycaster) {
  const d = new THREE.Vector3().subVectors(p2, p1);
  const dist = d.length(); d.normalize();
  raycaster.set(p1, d);
  const hits = raycaster.intersectObjects(envMeshes);
  return !(hits.length > 0 && hits[0].distance < dist);
}
