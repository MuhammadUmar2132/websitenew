"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import Image from "next/image";

const About = () => {
  const skills = [
    { name: "React.js", level: 95 },
    { name: "Node.js & Express.js", level: 92 },
    { name: "MongoDB & PostgreSQL", level: 90 },
    { name: "Next.js & TypeScript", level: 90 },
    { name: "REST APIs & JWT Auth", level: 95 },
    { name: "Tailwind CSS & HTML5/CSS3", level: 95 },
    { name: "Redux / Redux Toolkit", level: 88 },
    { name: "Git/GitHub, Docker & AWS", level: 85 },
  ];

  const canvasRef = useRef(null);
  const [isClient, setIsClient] = useState(false);
  const [randomValues, setRandomValues] = useState([]);

  useEffect(() => {
    setIsClient(true);

    // ✅ Generate once on mount
    setRandomValues(
      skills.map(() => ({
        width: Math.random() * 30 + 20,
        height: Math.random() * 30 + 20,
      }))
    );

    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvasRef.current.appendChild(renderer.domElement);

    // Lights
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(3, 10, 10);
    scene.add(dirLight);

    // Camera
    camera.position.set(0, 1, 3);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    let model = null;
    // ✅ Load GLB Model
    const loader = new GLTFLoader();
    loader.load(
      "/models/hero-model.glb",
      (gltf) => {
        model = gltf.scene;
        model.position.set(0, -1, 0);
        model.scale.set(1.5, 1.5, 1.5);
        scene.add(model);
      },
      undefined,
      (error) => console.error("Error loading model:", error)
    );

    // Animate Scene
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (model) model.rotation.y += 0.005;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
      // ✅ Proper cleanup: remove the same renderer DOM element
      if (canvasRef.current) {
        while (canvasRef.current.firstChild) {
          canvasRef.current.removeChild(canvasRef.current.firstChild);
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // ✅ no `skills` in dependencies

  if (!isClient) {
    return (
      <section id="about" className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Three.js Background Canvas */}
      <div ref={canvasRef} className="absolute inset-0 -z-10 opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Profile Image + Glow Effect */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-5/12 mb-8 md:mb-0 relative flex justify-center"
          >
            <div className="relative w-full max-w-[340px] aspect-[2/3] mx-auto rounded-3xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl shadow-indigo-500/25 z-10 group bg-gray-800">
              <Image
                src="/about.jpg"
                alt="Muhammad Umar - Full Stack Developer"
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, 340px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Glowing Backdrop Halo */}
            <div className="absolute -inset-4 bg-indigo-600/20 rounded-3xl blur-2xl -z-0 pointer-events-none"></div>
          </motion.div>

          {/* Text & Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-7/12"
          >
            <h3 className="text-2xl font-semibold text-white mb-4">Who am I?</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I&apos;m a dedicated <span className="text-indigo-400 font-semibold">MERN Stack & Full Stack Developer</span> with 2.5 years of professional experience building scalable, responsive, and high-performance web applications. I specialize in developing interactive user interfaces with React.js & Next.js, and robust backend services and RESTful APIs using Node.js & Express.js.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              My expertise covers database architecture & optimization with MongoDB and PostgreSQL (SQL & NoSQL), secure authentication (JWT), third-party API and payment gateway integrations, TypeScript, Redux Toolkit, and containerized deployments using Docker and AWS. I focus on writing clean, maintainable code, debugging and troubleshooting, and collaborating effectively using Git & GitHub.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-indigo-500/30 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-800/50 p-4 rounded-lg">
                    <div className="flex justify-between mb-1">
                      <span className="text-white font-medium">
                        {skill.name}
                      </span>
                      <span className="text-white">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
