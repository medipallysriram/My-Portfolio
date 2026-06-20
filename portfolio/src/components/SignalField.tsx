import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SignalFieldProps {
  resolveProgress: number; // 0 = pure noise, 1 = fully resolved constellation
}

// Particle count tuned for perf
const COUNT = 900;

export default function SignalField({ resolveProgress }: SignalFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(resolveProgress);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    progressRef.current = resolveProgress;
  }, [resolveProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Noise positions (scattered, random)
    const noisePositions = new Float32Array(COUNT * 3);
    // Target positions (resolved constellation — name initials "SM" traced as a point cloud)
    const targetPositions = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      noisePositions[i3] = (Math.random() - 0.5) * 36;
      noisePositions[i3 + 1] = (Math.random() - 0.5) * 22;
      noisePositions[i3 + 2] = (Math.random() - 0.5) * 14;
    }

    // Build a constellation target: scattered points clustering loosely into
    // two soft node-clusters connected by a line — evokes "network analysis"
    // without literally spelling letters (avoids gimmicky text-in-particles).
    const clusterCenters = [
      new THREE.Vector3(-7, 3, 0),
      new THREE.Vector3(-2, -4, 2),
      new THREE.Vector3(4, 4, -2),
      new THREE.Vector3(7, -2, 1),
      new THREE.Vector3(0, 0, 3),
    ];
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const center =
        clusterCenters[i % clusterCenters.length];
      const spread = 2.6;
      targetPositions[i3] = center.x + (Math.random() - 0.5) * spread;
      targetPositions[i3 + 1] = center.y + (Math.random() - 0.5) * spread;
      targetPositions[i3 + 2] = center.z + (Math.random() - 0.5) * spread;
    }

    const geometry = new THREE.BufferGeometry();
    const currentPositions = new Float32Array(noisePositions);
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(currentPositions, 3)
    );

    // Color gradient per-particle: blue -> violet
    const colors = new Float32Array(COUNT * 3);
    const colorA = new THREE.Color('#5B7FBF');
    const colorB = new THREE.Color('#9C7AE0');
    for (let i = 0; i < COUNT; i++) {
      const t = Math.random();
      const c = colorA.clone().lerp(colorB, t);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Connecting lines between nearby resolved points (drawn faintly, fade in with progress)
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    for (let c = 0; c < clusterCenters.length; c++) {
      const next = clusterCenters[(c + 1) % clusterCenters.length];
      const cur = clusterCenters[c];
      linePositions.push(cur.x, cur.y, cur.z, next.x, next.y, next.z);
    }
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(linePositions), 3)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color('#D4AF6A'),
      transparent: true,
      opacity: 0,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const posAttr = geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const progress = progressRef.current;

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;
        const nx = noisePositions[i3];
        const ny = noisePositions[i3 + 1];
        const nz = noisePositions[i3 + 2];
        const tx = targetPositions[i3];
        const ty = targetPositions[i3 + 1];
        const tz = targetPositions[i3 + 2];

        // Gentle ambient drift on the noise positions
        const drift = prefersReduced ? 0 : 0.4;
        const driftX = Math.sin(elapsed * 0.3 + i) * drift;
        const driftY = Math.cos(elapsed * 0.25 + i * 1.3) * drift;

        const mixedX = THREE.MathUtils.lerp(nx + driftX, tx, progress);
        const mixedY = THREE.MathUtils.lerp(ny + driftY, ty, progress);
        const mixedZ = THREE.MathUtils.lerp(nz, tz, progress);

        arr[i3] = THREE.MathUtils.lerp(arr[i3], mixedX, 0.06);
        arr[i3 + 1] = THREE.MathUtils.lerp(arr[i3 + 1], mixedY, 0.06);
        arr[i3 + 2] = THREE.MathUtils.lerp(arr[i3 + 2], mixedZ, 0.06);
      }
      posAttr.needsUpdate = true;

      lineMaterial.opacity = THREE.MathUtils.lerp(
        lineMaterial.opacity,
        progress * 0.5,
        0.05
      );

      // Mouse parallax on camera (subtle, premium)
      if (!prefersReduced) {
        camera.position.x = THREE.MathUtils.lerp(
          camera.position.x,
          mouseRef.current.x * 1.5,
          0.03
        );
        camera.position.y = THREE.MathUtils.lerp(
          camera.position.y,
          mouseRef.current.y * 1.0,
          0.03
        );
        camera.lookAt(0, 0, 0);

        points.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
