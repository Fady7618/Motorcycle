import { useState, useEffect, useRef } from 'react'
import Canvas from '../components/Canvas'
import Section1 from '../components/Section1'
import Section2 from '../components/Section2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins if not already registered
gsap.registerPlugin(ScrollTrigger);

function Home() {
  // State for model rotation - using radians
  const [modelRotation, setModelRotation] = useState([0, Math.PI / 4, 0]); // Default 45° rotation
  
  // References to sections
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  
  useEffect(() => {
    // Create ScrollTrigger for Section2
    const section2Trigger = ScrollTrigger.create({
      trigger: section2Ref.current,
      start: "top 80%", // Trigger when the top of Section2 enters the bottom 20% of viewport
      end: "bottom 20%", // End trigger when bottom of Section2 leaves top 20% of viewport
      onEnter: () => {
        // Change model rotation when entering Section2 (side view)
        setModelRotation([0, -1, 0]); // 135° rotation (side view)
      },
      onLeaveBack: () => {
        // Reset model rotation when scrolling back up
        setModelRotation([0, Math.PI / 4, 0]); // 45° rotation (front-angled view)
      }
    });
    
    // Cleanup function
    return () => {
      if (section2Trigger) section2Trigger.kill();
    };
  }, []);
  
  return (
    <div className="w-full flex flex-col items-center bg-zinc-800">
      <h1 className="text-3xl font-bold text-white mb-6 pt-8">3D Motorcycle Viewer</h1>
      
      {/* Fixed Canvas container */}
      <div className="fixed top-0 w-full h-[90vh] rounded-lg overflow-hidden z-50">
        <Canvas modelRotation={modelRotation} />
      </div>
      
      {/* Content sections with large heights to enable scrolling */}
      <div ref={section1Ref} className="w-full min-h-screen pt-[100vh] relative z-10">
        <Section1 />
      </div>
      
      <div ref={section2Ref} className="w-full min-h-screen relative z-10">
        <Section2 />
      </div>
      
      {/* Extra padding to ensure enough scrolling space */}
      <div className="h-[50vh]"></div>
    </div>
  );
}

export default Home;