/* ═══════════════════════════════════════════
   js/three-bg.js
   Three.js 3D floating background
   Runs as soon as the script loads
═══════════════════════════════════════════ */

(function initThreeBackground() {
  const canvas   = document.getElementById('three-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  /* ── Resize handler ─────────────────── */
  function onResize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  onResize();
  window.addEventListener('resize', onResize);

  /* ── Materials ──────────────────────── */
  const matGold1 = new THREE.MeshBasicMaterial({ color: 0xc8862a, wireframe: true, transparent: true, opacity: 0.18 });
  const matGold2 = new THREE.MeshBasicMaterial({ color: 0xf5c842, wireframe: true, transparent: true, opacity: 0.10 });
  const matGold3 = new THREE.MeshBasicMaterial({ color: 0x8b5e1a, wireframe: true, transparent: true, opacity: 0.14 });

  /* ── Objects ────────────────────────── */
  const objects = [];

  function addObject(geometry, material, position, rotation) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    scene.add(mesh);
    objects.push({ mesh, rx: rotation[0], ry: rotation[1], rz: rotation[2] });
    return mesh;
  }

  // Central large torus knot — like a sacred yantra
  addObject(
    new THREE.TorusKnotGeometry(1.2, 0.28, 80, 12, 2, 3),
    matGold1,
    [0, 0, -2],
    [0.003, 0.005, 0.002]
  );

  // Icosahedron — top right
  addObject(
    new THREE.IcosahedronGeometry(0.7, 1),
    matGold2,
    [3.5, 2, -3],
    [0.006, 0.004, 0.003]
  );

  // Octahedron — bottom left
  addObject(
    new THREE.OctahedronGeometry(0.9, 0),
    matGold3,
    [-3.8, -2, -3.5],
    [0.004, 0.007, 0.005]
  );

  // Torus — top left
  addObject(
    new THREE.TorusGeometry(0.5, 0.15, 12, 40),
    matGold2,
    [-3, 2.5, -2],
    [0.008, 0.005, 0.002]
  );

  // Small torus knot — bottom right
  addObject(
    new THREE.TorusKnotGeometry(0.5, 0.1, 60, 8, 3, 5),
    matGold3,
    [3.8, -2.5, -2.5],
    [0.005, 0.008, 0.004]
  );

  // Dodecahedron — centre left
  addObject(
    new THREE.DodecahedronGeometry(0.55, 0),
    matGold1,
    [-1.8, 0.5, -1.5],
    [0.007, 0.003, 0.006]
  );

  /* ── Mouse parallax ─────────────────── */
  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', e => {
    targetX = (e.clientX / window.innerWidth  - 0.5) * 0.4;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.3;
  });

  /* ── Render loop ────────────────────── */
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;

    objects.forEach((o, i) => {
      o.mesh.rotation.x += o.rx;
      o.mesh.rotation.y += o.ry;
      o.mesh.rotation.z += o.rz;
      // gentle independent float
      o.mesh.position.y += Math.sin(t + i * 1.3) * 0.002;
    });

    // smooth camera parallax
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (-targetY - camera.position.y) * 0.04;

    renderer.render(scene, camera);
  }

  animate();
})();
