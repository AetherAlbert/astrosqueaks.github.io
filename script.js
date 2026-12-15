import {
  buildingsData,
  portfolioProjects,
  renderInspectorContent,
} from "./contentData.js";

// --- 1. SCENE, CAMERA & RENDERER SETUP ---
const container = document.getElementById("canvas-container");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f19);
scene.fog = new THREE.FogExp2(0x0b0f19, 0.015);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(0, 14, 16);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// --- 2. LIGHTING ---
const ambientLight = new THREE.AmbientLight(0xd9e6ff, 0.6);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
dirLight.position.set(20, 30, 15);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
scene.add(dirLight);

// --- 3. GROUND & ENVIRONMENT ---
const groundGeo = new THREE.PlaneGeometry(120, 120);
const groundMat = new THREE.MeshStandardMaterial({
  color: 0x1e293b,
  roughness: 0.8,
  metalness: 0.1,
});
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Central Cobblestone Path
const pathGeo = new THREE.PlaneGeometry(8, 90);
const pathMat = new THREE.MeshStandardMaterial({
  color: 0x334155,
  roughness: 0.9,
});
const path = new THREE.Mesh(pathGeo, pathMat);
path.rotation.x = -Math.PI / 2;
path.position.y = 0.01;
path.receiveShadow = true;
scene.add(path);

// --- CHARACTER MESH SETUP (Grey Placeholder Block) ---
const playerGroup = new THREE.Group();
scene.add(playerGroup);

const charBodyGeo = new THREE.BoxGeometry(1.2, 1.8, 0.8);
const charBodyMat = new THREE.MeshStandardMaterial({
  color: 0x64748b,
  roughness: 0.4,
});
const charBody = new THREE.Mesh(charBodyGeo, charBodyMat);
charBody.position.y = 1.0;
charBody.castShadow = true;
playerGroup.add(charBody);

const charHeadGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
const charHeadMat = new THREE.MeshStandardMaterial({
  color: 0x94a3b8,
  roughness: 0.3,
});
const charHead = new THREE.Mesh(charHeadGeo, charHeadMat);
charHead.position.y = 2.1;
charHead.castShadow = true;
playerGroup.add(charHead);

playerGroup.position.set(0, 0, 20);

// Generate Building Meshes & Interaction Zones from contentData.js
const buildingMeshes = [];
buildingsData.forEach((data) => {
  const bGroup = new THREE.Group();

  const bGeo = new THREE.BoxGeometry(data.size.w, data.size.h, data.size.d);
  const bMat = new THREE.MeshStandardMaterial({
    color: data.color,
    roughness: 0.7,
  });
  const mesh = new THREE.Mesh(bGeo, bMat);
  mesh.position.y = data.size.h / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  bGroup.add(mesh);

  const padGeo = new THREE.RingGeometry(1.2, 1.6, 32);
  const padMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
  });
  const pad = new THREE.Mesh(padGeo, padMat);
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, 0.02, data.size.d / 2 + 1.5);
  bGroup.add(pad);

  bGroup.position.set(data.pos.x, 0, data.pos.z);
  scene.add(bGroup);

  buildingMeshes.push({
    id: data.id,
    name: data.name,
    content: data.content,
    pos: bGroup.position,
    triggerRadius: 3.5,
  });
});

// Simple prop
const crateGeo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
const crateMat = new THREE.MeshStandardMaterial({
  color: 0x475569,
  roughness: 0.8,
});
const crate = new THREE.Mesh(crateGeo, crateMat);
crate.position.set(-6, 0.6, 5);
crate.castShadow = true;
scene.add(crate);

// --- 4. GAME CONTROLS & MOVEMENT STATE ---
const keys = { w: false, a: false, s: false, d: false, space: false, e: false };
let targetPosition = new THREE.Vector3(0, 0, 20);
let isClickNavigating = false;
const playerSpeed = 10;
const raycaster = new THREE.Raycaster();
const mouseCoord = new THREE.Vector2();

const modal = document.getElementById("rpg-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalBody = document.getElementById("modal-body");

// Helper to check if modal is open
function isModalOpen() {
  return !modal.classList.contains("hidden");
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Escape" && isModalOpen()) {
    closeModal();
    return;
  }

  // Stop player movement & dashes while modal is open (enables typing in forms!)
  if (isModalOpen()) return;

  if (e.code === "KeyW" || e.code === "ArrowUp") keys.w = true;
  if (e.code === "KeyA" || e.code === "ArrowLeft") keys.a = true;
  if (e.code === "KeyS" || e.code === "ArrowDown") keys.s = true;
  if (e.code === "KeyD" || e.code === "ArrowRight") keys.d = true;
  if (e.code === "Space") {
    keys.space = true;
    triggerDash();
  }
  if (e.code === "KeyE") checkBuildingInteraction();
});

window.addEventListener("keyup", (e) => {
  if (e.code === "KeyW" || e.code === "ArrowUp") keys.w = false;
  if (e.code === "KeyA" || e.code === "ArrowLeft") keys.a = false;
  if (e.code === "KeyS" || e.code === "ArrowDown") keys.s = false;
  if (e.code === "KeyD" || e.code === "ArrowRight") keys.d = false;
  if (e.code === "Space") keys.space = false;
});

// Click-to-move point & click support (attached to container canvas only)
container.addEventListener("pointerdown", (e) => {
  if (isModalOpen() || e.target.closest(".hud-bar, .modal, button")) return;

  mouseCoord.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouseCoord.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouseCoord, camera);
  const intersects = raycaster.intersectObject(ground);
  if (intersects.length > 0) {
    targetPosition.copy(intersects[0].point);
    targetPosition.y = 0;
    isClickNavigating = true;
  }
});

let isDashing = false;
function triggerDash() {
  isDashing = true;
  setTimeout(() => {
    isDashing = false;
  }, 200);
}

// --- 5. MODAL & UI INTERACTION SYSTEM ---
function openBuildingModal(building) {
  // Stop movement when opening a modal
  keys.w = keys.a = keys.s = keys.d = false;
  isClickNavigating = false;

  modalEyebrow.textContent = building.id.toUpperCase() + " // ZONE";
  modalTitle.textContent = building.name;
  modalBody.innerHTML = building.content;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Handle Inventory Slot Button Clicks inside the Portfolio Modal
modalBody.addEventListener("click", (e) => {
  const slotBtn = e.target.closest(".inv-slot-btn");
  if (!slotBtn) return;

  modalBody
    .querySelectorAll(".inv-slot-btn")
    .forEach((btn) => btn.classList.remove("active"));
  slotBtn.classList.add("active");

  const project = portfolioProjects.find(
    (p) => p.id === slotBtn.dataset.projId,
  );
  const inspector = document.getElementById("inv-inspector-pane");
  if (project && inspector) {
    inspector.innerHTML = renderInspectorContent(project);
  }
});

function checkBuildingInteraction() {
  buildingMeshes.forEach((b) => {
    const dist = playerGroup.position.distanceTo(b.pos);
    if (dist < b.triggerRadius) {
      openBuildingModal(b);
    }
  });
}

// HUD Teleport Buttons
document.querySelectorAll(".tp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    const found = buildingMeshes.find((b) => b.id === targetId);
    if (found) {
      targetPosition.set(found.pos.x, 0, found.pos.z + 2.5);
      isClickNavigating = true;
      setTimeout(() => openBuildingModal(found), 600);
    }
  });
});

// --- 6. MAIN GAME LOOP ---
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  // Only move player if no modal is open
  if (!isModalOpen()) {
    const moveDir = new THREE.Vector3();
    if (keys.w) moveDir.z -= 1;
    if (keys.s) moveDir.z += 1;
    if (keys.a) moveDir.x -= 1;
    if (keys.d) moveDir.x += 1;

    if (moveDir.length() > 0) {
      isClickNavigating = false;
      moveDir.normalize();
      const speed = isDashing ? playerSpeed * 2.5 : playerSpeed;
      playerGroup.position.addScaledVector(moveDir, speed * delta);
    } else if (isClickNavigating) {
      const dir = new THREE.Vector3().subVectors(
        targetPosition,
        playerGroup.position,
      );
      const dist = dir.length();
      if (dist > 0.2) {
        dir.normalize();
        const speed = isDashing ? playerSpeed * 2.5 : playerSpeed;
        playerGroup.position.addScaledVector(
          dir,
          Math.min(speed * delta, dist),
        );
      } else {
        isClickNavigating = false;
      }
    }
  }

  // Clamp player within world bounds
  playerGroup.position.x = Math.max(-50, Math.min(50, playerGroup.position.x));
  playerGroup.position.z = Math.max(-55, Math.min(50, playerGroup.position.z));

  // Smooth Camera follow
  const targetCamPos = new THREE.Vector3(
    playerGroup.position.x,
    playerGroup.position.y + 14,
    playerGroup.position.z + 16,
  );
  camera.position.lerp(targetCamPos, 0.1);
  camera.lookAt(
    playerGroup.position.x,
    playerGroup.position.y + 1,
    playerGroup.position.z,
  );

  renderer.render(scene, camera);
}

// Window resize handler
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
