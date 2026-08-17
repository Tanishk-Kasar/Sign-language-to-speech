"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DGem() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Group for objects
    const group = new THREE.Group();
    scene.add(group);

    // Main 3D Gem / Icosahedron Geometry
    const geometry = new THREE.IcosahedronGeometry(1.8, 0);

    // Glass-like material with physical properties
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      emissive: 0x1e1b4b,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.85, // Glass transparency
      thickness: 1.2,
      ior: 1.5, // Index of refraction
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
    });

    const mainMesh = new THREE.Mesh(geometry, material);
    group.add(mainMesh);

    // Outer Wireframe Overlay for Glass Construct Look
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.82, 0);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    group.add(wireframeMesh);

    // Inner Glowing Core
    const coreGeometry = new THREE.OctahedronGeometry(0.8, 0);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0xd946ef,
      emissive: 0xd946ef,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(coreMesh);

    // Orbiting Rings
    const ring1Geo = new THREE.TorusGeometry(2.6, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.1, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xd946ef,
      emissive: 0xc026d3,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    // Orbiting floating crystal particles
    const crystalCount = 12;
    const crystals: THREE.Mesh[] = [];
    const crystalGeo = new THREE.TetrahedronGeometry(0.15, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      roughness: 0.3,
    });

    for (let i = 0; i < crystalCount; i++) {
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);
      const angle = (i / crystalCount) * Math.PI * 2;
      const radius = 3.2 + Math.random() * 0.5;
      crystal.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 1.5,
        Math.sin(angle) * radius
      );
      crystals.push(crystal);
      group.add(crystal);
    }

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x8b5cf6, 3, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x06b6d4, 3, 20);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth target interpolation for responsive tilt
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotate 3D elements
      mainMesh.rotation.y = elapsedTime * 0.3;
      mainMesh.rotation.x = elapsedTime * 0.2;
      wireframeMesh.rotation.y = elapsedTime * 0.3;
      wireframeMesh.rotation.x = elapsedTime * 0.2;

      coreMesh.rotation.y = -elapsedTime * 0.5;
      coreMesh.rotation.z = elapsedTime * 0.4;

      ring1.rotation.z = elapsedTime * 0.2;
      ring2.rotation.x = elapsedTime * 0.15;

      // Animate floating crystal particles
      crystals.forEach((c, idx) => {
        const speed = 0.5 + (idx % 3) * 0.2;
        const angle = elapsedTime * speed + idx;
        const radius = 3.2;
        c.position.x = Math.cos(angle) * radius;
        c.position.z = Math.sin(angle) * radius;
        c.position.y += Math.sin(elapsedTime * 2 + idx) * 0.005;
        c.rotation.x += 0.02;
        c.rotation.y += 0.02;
      });

      // Apply tilt to main group based on mouse
      group.rotation.y = targetX * 0.8;
      group.rotation.x = -targetY * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[550px] flex items-center justify-center">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      {/* Dynamic ambient backdrop reflection glow */}
      <div className="absolute inset-0 pointer-events-none rounded-full bg-gradient-to-tr from-violet-600/20 via-cyan-500/10 to-fuchsia-500/20 blur-3xl -z-10 animate-pulse-glow" />
    </div>
  );
}
