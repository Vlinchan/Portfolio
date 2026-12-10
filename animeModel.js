import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ==========================================================
// HERO 3D ANIME CHARACTER (./models/animeGirl.glb)
// Optimized with IntersectionObserver auto-pause & click emote
// ==========================================================
window.addEventListener('load', () => {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable for hero 3D model:', err);
    return;
  }

  const scene = new THREE.Scene();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const sizes = {
    width: canvas.clientWidth || 480,
    height: canvas.clientHeight || 480
  };
  renderer.setSize(sizes.width, sizes.height, false);

  const camera = new THREE.PerspectiveCamera(35, sizes.width / sizes.height, 0.1, 100);
  camera.position.set(0, 1.4, 4.1);
  scene.add(camera);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));

  const sun = new THREE.DirectionalLight(0xfff1e0, 2);
  sun.position.set(5, 6, 5);
  sun.castShadow = true;
  scene.add(sun);

  const rim = new THREE.DirectionalLight(0xff6a2b, 1.35);
  rim.position.set(-5, 3, -2);
  scene.add(rim);

  // Glowing Platform
  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.5, 0.18, 48),
    new THREE.MeshStandardMaterial({ color: 0x1b1c26, roughness: 0.35, metalness: 0.4 })
  );
  platform.position.y = -1.14;
  platform.receiveShadow = true;
  scene.add(platform);

  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.03, 14, 72),
    new THREE.MeshStandardMaterial({ color: 0xff6a2b, emissive: 0xff6a2b, emissiveIntensity: 1.4 })
  );
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = -1.04;
  scene.add(glowRing);

  // Bone animation state
  let model = null;
  const initialRotations = {};
  let headBone, neckBone, spineBone, chestBone, upperChestBone;
  let leftShoulderBone, rightShoulderBone;
  let leftArmBone, rightArmBone;
  let leftForeArmBone, rightForeArmBone;

  function setupBone(keyword) {
    if (!model) return null;
    let found = null;
    model.traverse(child => {
      if (child.isBone && child.name.toLowerCase().includes(keyword.toLowerCase())) {
        found = child;
      }
    });
    if (found) {
      initialRotations[keyword] = {
        x: found.rotation.x,
        y: found.rotation.y,
        z: found.rotation.z
      };
    }
    return found;
  }

  // Load ./models/animeGirl.glb
  const loader = new GLTFLoader();
  loader.load(
    './models/animeGirl.glb',
    gltf => {
      model = gltf.scene;
      model.scale.set(1.5, 1.5, 1.5);
      model.position.set(0, 1.1, 0);
      scene.add(model);

      model.traverse(child => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      headBone = setupBone('head');
      neckBone = setupBone('neck');
      spineBone = setupBone('spine');
      chestBone = setupBone('chest');
      upperChestBone = setupBone('upperchest');

      leftShoulderBone = setupBone('shoulder_l');
      rightShoulderBone = setupBone('shoulder_r');
      leftArmBone = setupBone('upperarm_l');
      rightArmBone = setupBone('upperarm_r');
      leftForeArmBone = setupBone('lowerarm_l');
      rightForeArmBone = setupBone('lowerarm_r');
    },
    undefined,
    err => console.warn('Could not load ./models/animeGirl.glb:', err)
  );

  // Pointer & click spin interaction
  const mouse = { x: 0, y: 0 };
  let spinBoost = 0;

  window.addEventListener('pointermove', e => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  canvas.addEventListener('click', () => {
    spinBoost = Math.PI * 2;
  });

  // Visibility Auto-Pause
  let inView = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      inView = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  const clock = new THREE.Clock();
  let velocity = 0;
  let landed = false;

  function animate() {
    requestAnimationFrame(animate);
    if (!inView) return;

    const t = clock.getElapsedTime();

    if (model && !landed) {
      velocity += 0.015;
      model.position.y -= velocity;
      if (model.position.y <= -1) {
        model.position.y = -1;
        velocity = 0;
        landed = true;
      }
    }

    if (model && landed) {
      model.position.y = -1 + Math.sin(t * 2) * 0.02;
      if (spinBoost > 0.01) {
        const step = spinBoost * 0.1;
        model.rotation.y += step;
        spinBoost -= step;
      } else {
        model.rotation.y += (mouse.x * 0.28 - model.rotation.y) * 0.06;
      }
    }

    if (spineBone) spineBone.rotation.x = initialRotations.spine.x + Math.sin(t * 2) * 0.015;
    if (chestBone) chestBone.rotation.x = initialRotations.chest.x + Math.sin(t * 2) * 0.02;
    if (upperChestBone) upperChestBone.rotation.x = initialRotations.upperchest.x + Math.sin(t * 2) * 0.03;

    if (headBone) {
      headBone.rotation.y = initialRotations.head.y + mouse.x * 0.35;
      headBone.rotation.x = initialRotations.head.x + mouse.y * 0.15 + Math.sin(t * 2) * 0.01;
    }
    if (neckBone) {
      neckBone.rotation.y = initialRotations.neck.y + mouse.x * 0.15;
      neckBone.rotation.x = initialRotations.neck.x + mouse.y * 0.05;
    }

    if (leftShoulderBone) {
      leftShoulderBone.rotation.z = initialRotations.shoulder_l.z + Math.sin(t * 2) * 0.04;
      leftShoulderBone.rotation.x = initialRotations.shoulder_l.x + Math.sin(t * 1.5) * 0.015;
    }
    if (rightShoulderBone) {
      rightShoulderBone.rotation.z = initialRotations.shoulder_r.z - Math.sin(t * 2) * 0.04;
      rightShoulderBone.rotation.x = initialRotations.shoulder_r.x - Math.sin(t * 1.5) * 0.015;
    }
    if (leftArmBone) {
      leftArmBone.rotation.z = initialRotations.upperarm_l.z + Math.sin(t * 2) * 0.08;
      leftArmBone.rotation.x = initialRotations.upperarm_l.x + Math.sin(t * 1.7) * 0.03;
    }
    if (rightArmBone) {
      rightArmBone.rotation.z = initialRotations.upperarm_r.z - Math.sin(t * 2) * 0.08;
      rightArmBone.rotation.x = initialRotations.upperarm_r.x - Math.sin(t * 1.7) * 0.03;
    }
    if (leftForeArmBone) {
      leftForeArmBone.rotation.z = initialRotations.lowerarm_l.z + Math.sin(t * 2.3) * 0.05;
      leftForeArmBone.rotation.x = initialRotations.lowerarm_l.x + Math.sin(t * 1.2) * 0.03;
    }
    if (rightForeArmBone) {
      rightForeArmBone.rotation.z = initialRotations.lowerarm_r.z - Math.sin(t * 2.3) * 0.05;
      rightForeArmBone.rotation.x = initialRotations.lowerarm_r.x - Math.sin(t * 1.2) * 0.03;
    }

    platform.rotation.y += 0.0025;
    glowRing.material.emissiveIntensity = 1.1 + Math.sin(t * 2.6) * 0.35;
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    sizes.width = canvas.clientWidth || 480;
    sizes.height = canvas.clientHeight || 480;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height, false);
  });
});
