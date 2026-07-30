/* ==========================================================================
   KRYONOS MAXIMUM 3D MOTION ENGINE — THAKUR SAMRAT PRATEEK RAJ
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCustomCursor();
  initBootSequence();
  initThreeJSBackground();
  initClock();
  initTypingEffect();
  initTelemetryCharts();
  initTerminal();
  initNeuralCanvas();
  initCounters();
  initWidgetControls();
  initTiltEffect();
  initGSAPAnimations();
});

/* 1. CUSTOM CURSOR */
function initCustomCursor() {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  if (!cursorDot || !cursorRing) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  // Hover scaling on interactive elements
  const interactiveElems = document.querySelectorAll("a, button, input, .hud-card, .glass-project-card, .module-card, .social-box");
  interactiveElems.forEach(elem => {
    elem.addEventListener("mouseenter", () => {
      cursorRing.style.width = "60px";
      cursorRing.style.height = "60px";
      cursorRing.style.borderColor = "#ff0055";
    });
    elem.addEventListener("mouseleave", () => {
      cursorRing.style.width = "42px";
      cursorRing.style.height = "42px";
      cursorRing.style.borderColor = "#00f0ff";
    });
  });
}

/* 2. OS BOOT SEQUENCE SIMULATION */
function initBootSequence() {
  const bootLoader = document.getElementById("boot-loader");
  const progressFill = document.getElementById("boot-progress-fill");
  const percentageTxt = document.getElementById("boot-percentage");
  const logTxt = document.getElementById("boot-log-text");
  const skipBtn = document.getElementById("skip-boot-btn");

  if (!bootLoader) return;

  const bootLogs = [
    "> KRYON_OS_BOOTLOADER v4.2.0-RELEASE",
    "> INITIALIZING x86_64 HARDWARE HANDSHAKE...",
    "> LOADING GDT/IDT INTERRUPT VECTOR TABLES...",
    "> ENABLING MMU VIRTUAL MEMORY PAGING...",
    "> STARTING PREEMPTIVE PROCESS SCHEDULER...",
    "> MOUNTING VIRTUAL FILESYSTEM (VFS)...",
    "> LOADING BARE-METAL HARDWARE DRIVERS...",
    "> ACTIVATING NEURAL AI ENGINE SUBROUTINES...",
    "> KRYONOS DESKTOP ENVIRONMENT READY."
  ];

  let progress = 0;
  let logIdx = 0;

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 5;
    if (progress > 100) progress = 100;

    progressFill.style.width = `${progress}%`;
    percentageTxt.textContent = `${progress}%`;

    const stepIdx = Math.floor((progress / 100) * (bootLogs.length - 1));
    if (stepIdx > logIdx && stepIdx < bootLogs.length) {
      logIdx = stepIdx;
      logTxt.textContent = bootLogs[logIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(dismissBootLoader, 300);
    }
  }, 100);

  function dismissBootLoader() {
    bootLoader.style.opacity = "0";
    bootLoader.style.visibility = "hidden";
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      clearInterval(interval);
      dismissBootLoader();
    });
  }
}

/* 3. THREE.JS 3D SYNTHWAVE GRID & DUAL HOLO CORE BACKGROUND */
function initThreeJSBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020612, 0.012);

  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 18, 40);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 1. 3D Moving Perspective Grid Plane
  const gridHelper = new THREE.GridHelper(240, 80, 0x00f0ff, 0x004466);
  gridHelper.position.y = -12;
  scene.add(gridHelper);

  // 2. 3D Floating Rotating Cyberpunk Hologram Core (TorusKnot Wireframe)
  const coreGeo = new THREE.TorusKnotGeometry(7, 2, 140, 20);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.55
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(0, 10, -20);
  scene.add(coreMesh);

  // Inner Crimson Ring
  const ringGeo = new THREE.TorusGeometry(12, 0.4, 16, 100);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff0055, wireframe: true, transparent: true, opacity: 0.7 });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.set(0, 10, -20);
  scene.add(ringMesh);

  // Outer Gold Orb Ring
  const orbGeo = new THREE.IcosahedronGeometry(4, 2);
  const orbMat = new THREE.MeshBasicMaterial({ color: 0xffb700, wireframe: true, transparent: true, opacity: 0.4 });
  const orbMesh = new THREE.Mesh(orbGeo, orbMat);
  orbMesh.position.set(0, 10, -20);
  scene.add(orbMesh);

  // 3. 3D Particle Cloud
  const particleCount = 600;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 160;
    positions[i + 1] = Math.random() * 80 - 15;
    positions[i + 2] = (Math.random() - 0.5) * 160;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 1.0,
    transparent: true,
    opacity: 0.8
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Mouse Parallax Physics
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX - window.innerWidth / 2) * 0.015;
    targetY = (e.clientY - window.innerHeight / 2) * 0.015;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);

    // Continuous 3D Motion
    coreMesh.rotation.x += 0.008;
    coreMesh.rotation.y += 0.012;

    ringMesh.rotation.x -= 0.01;
    ringMesh.rotation.z += 0.008;

    orbMesh.rotation.y -= 0.015;

    // Grid continuous moving effect
    gridHelper.position.z = (gridHelper.position.z + 0.25) % 3.0;

    // Smooth Camera Parallax
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY + 18 - camera.position.y) * 0.05;
    camera.lookAt(0, 5, -20);

    renderer.render(scene, camera);
  }
  animate();
}

/* 4. REAL-TIME SYSTEM CLOCK */
function initClock() {
  const clockElem = document.getElementById("nav-clock");
  if (!clockElem) return;

  function update() {
    const now = new Date();
    clockElem.textContent = now.toUTCString().split(" ")[4] + " UTC";
  }
  setInterval(update, 1000);
  update();
}

/* 5. HERO TYPING SUBTITLE EFFECT */
function initTypingEffect() {
  const target = document.getElementById("hero-typing-target");
  if (!target) return;

  const roles = [
    "System Architect & Kernel Developer",
    "Operating System Developer (KryonOS)",
    "Artificial Intelligence Engineer",
    "Robotics & Embedded Hardware Pioneer"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
    } else {
      target.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? 30 : 70;

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

/* 6. TELEMETRY CHARTS (CPU, GPU, RAM, NET) */
function initTelemetryCharts() {
  createGraphCanvas("cpu-chart", "#00f0ff");
  createGraphCanvas("ai-chart", "#ff0055");
  createGraphCanvas("ram-chart", "#00ff66");
  createGraphCanvas("net-chart", "#ffb700");

  // Dynamic random gauge updates
  setInterval(() => {
    const cpu = Math.floor(Math.random() * 25) + 15;
    document.getElementById("cpu-val").textContent = `${cpu}%`;
    document.getElementById("cpu-bar").style.width = `${cpu}%`;

    const ai = (Math.random() * 4 + 95).toFixed(1);
    document.getElementById("ai-val").textContent = `${ai}%`;
    document.getElementById("ai-bar").style.width = `${ai}%`;
  }, 2000);
}

function createGraphCanvas(id, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = canvas.parentElement.clientWidth - 40;
  canvas.height = 60;

  const points = [];
  for (let i = 0; i < 30; i++) {
    points.push(Math.random() * 40 + 10);
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    points.shift();
    points.push(Math.random() * 40 + 10);

    ctx.beginPath();
    const step = canvas.width / (points.length - 1);
    ctx.moveTo(0, canvas.height - points[0]);

    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(i * step, canvas.height - points[i]);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.15;
    ctx.fill();
    ctx.globalAlpha = 1.0;
  }
  setInterval(render, 250);
}

/* 7. INTERACTIVE LINUX TERMINAL CONSOLE */
function initTerminal() {
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  const copyBtn = document.getElementById("term-copy-btn");
  const clearBtn = document.getElementById("term-clear-btn");

  if (!input || !output) return;

  const commandMap = {
    help: "Available commands: <span class='cmd-highlight'>sysinfo</span>, <span class='cmd-highlight'>whoami</span>, <span class='cmd-highlight'>kryonos</span>, <span class='cmd-highlight'>projects</span>, <span class='cmd-highlight'>matrix</span>, <span class='cmd-highlight'>clear</span>, <span class='cmd-highlight'>sudo</span>",
    whoami: "Thakur Samrat Prateek Raj (@unknownperson010) - System Architect & AI Engineer",
    sysinfo: "OS: KryonOS Kernel v4.2.0-x86_64 | CPU: Monolithic Core | RAM: 32GB DDR5 | Status: ONLINE 100%",
    kryonos: "KryonOS: Next-generation custom operating system built from scratch in C/C++/Assembly. Features virtual memory, process scheduler & local AI execution.",
    projects: "1. KryonOS Kernel\n2. Smart AI & IoT Platform\n3. Student Laptop Initiative\n4. Autonomous Robotics Platform",
    matrix: "C (96%), C++ (96%), Python (92%), Assembly (85%), Linux Kernel (94%), FreeRTOS (86%), ESP32 (90%)",
    sudo: "Permission granted. You are already running as root."
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const cmd = input.value.trim().toLowerCase();
      if (!cmd) return;

      // Render User Command
      const line = document.createElement("div");
      line.className = "term-line prompt";
      line.innerHTML = `root@unknownperson010:~$ ${cmd}`;
      output.appendChild(line);

      // Render Response
      const res = document.createElement("div");
      res.className = "term-line highlight";

      if (cmd === "clear") {
        output.innerHTML = "";
      } else if (commandMap[cmd]) {
        res.innerHTML = commandMap[cmd];
        output.appendChild(res);
      } else {
        res.innerHTML = `<span style='color:#ff0055'>zsh: command not found: ${cmd}</span>. Type 'help' for options.`;
        output.appendChild(res);
      }

      input.value = "";
      output.scrollTop = output.scrollHeight;
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(output.innerText).then(() => {
        copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
        setTimeout(() => copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`, 2000);
      });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => output.innerHTML = "");
  }
}

/* 8. NEURAL NETWORK CANVAS VISUALIZER */
function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = canvas.parentElement.clientWidth);
  let h = (canvas.height = canvas.parentElement.clientHeight);

  const nodes = [];
  const count = 50;

  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      radius: Math.random() * 3.5 + 2
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#00f0ff";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#00f0ff";
      ctx.fill();
      ctx.shadowBlur = 0;

      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dist = Math.hypot(n.x - n2.x, n.y - n2.y);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = "#00f0ff";
          ctx.globalAlpha = 0.35 * (1 - dist / 130);
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* 9. COUNTER ANIMATION */
function initCounters() {
  const counters = document.querySelectorAll(".counter-num");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    let count = 0;
    const step = Math.ceil(target / 60);

    function update() {
      count += step;
      if (count > target) count = target;
      counter.textContent = count;
      if (count < target) requestAnimationFrame(update);
    }
    update();
  });
}

/* 10. WIDGET CONTROLS (FULLSCREEN) */
function initWidgetControls() {
  const fullscreenBtn = document.getElementById("btn-toggle-fullscreen");
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
    });
  }
}

/* 11. 3D TILT CARD EFFECT */
function initTiltEffect() {
  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -15;
      const rotateY = ((x - centerX) / centerX) * 15;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

/* 12. GSAP SCROLL ANIMATIONS */
function initGSAPAnimations() {
  if (typeof gsap === "undefined") return;

  gsap.from(".hero-main-title", { duration: 1.2, y: 50, opacity: 0, ease: "power3.out", delay: 0.2 });
  gsap.from(".hero-bio", { duration: 1, y: 30, opacity: 0, ease: "power3.out", delay: 0.5 });
  gsap.from(".hero-actions", { duration: 1, y: 30, opacity: 0, ease: "power3.out", delay: 0.7 });
}
