"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function OrbCore() {
    return (
        <mesh renderOrder={1}> {/* Draw First (Low Order) */}
            {/* Invisible Occluder Sphere */}
            {/* Radius 1.7 for tighter fit (was 1.85) */}
            <sphereGeometry args={[1.72, 64, 64]} />
            <meshBasicMaterial color="black" colorWrite={false} />
        </mesh>
    );
}

function OrbitingRing() {
    const groupRef = useRef<THREE.Group>(null);

    const texture = useMemo(() => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const width = 4096;
        const height = 256;
        canvas.width = width;
        canvas.height = height;

        if (ctx) {
            ctx.fillStyle = "#000000";
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = "#FFFFFF";
            ctx.font = "bold 48px Inter, Arial, sans-serif";
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";

            const text = "CHATGPT • CLAUDE • PERPLEXITY • GEMINI • AI SEARCH • ";
            const textWidth = ctx.measureText(text).width;

            let x = 0;
            while (x < width) {
                ctx.fillText(text, x, height / 2);
                x += textWidth;
            }
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.repeat.set(1, 1);
        tex.anisotropy = 16;
        return tex;
    }, []);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.15;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Outer Wall (Text) - FrontSide */}
            <mesh renderOrder={2}> {/* Draw Second */}
                <cylinderGeometry args={[2.7, 2.7, 0.6, 64, 1, true]} />
                <meshBasicMaterial
                    map={texture}
                    side={THREE.FrontSide}
                    transparent={false}
                />
            </mesh>

            {/* Inner Wall (Black) - BackSide */}
            <mesh renderOrder={2}> {/* Draw Second */}
                {/* Radius 2.45 to prevent Z-fighting with Outer Wall (2.5) */}
                <cylinderGeometry args={[2.7, 2.7, 0.6, 64, 1, true]} />
                <meshBasicMaterial color="#000000" side={THREE.BackSide} />
            </mesh>
        </group>
    );
}

export default function HeroOrb() {
    return (
        // Expand canvas horizontally (200% width) to prevent ring clipping
        // Vertical bounds kept strict to match CSS sphere aspect ratio
        <div className="absolute top-0 bottom-0 left-[-50%] right-[-50%] z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 8], fov: 35 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <group rotation={[0.35, 0, 0.4]}>
                    <OrbitingRing />
                    {/* Core is drawn first via renderOrder, but position shouldn't matter */}
                    <OrbCore />
                </group>
            </Canvas>
        </div>
    );
}
