import {useRef , useEffect} from 'react';
import Home from './pages/Home';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
gsap.registerPlugin(ScrollSmoother , ScrollTrigger);

function App() {
  // const wrapperRef = useRef(null);
  // const contentRef = useRef(null);
  
  // useEffect(() => {
  //   const smoother = ScrollSmoother.create({
  //     wrapper: wrapperRef.current,
  //     content: contentRef.current,
  //     smooth: 1, // Smoothness of the scroll
  //     effects: true, // Enable effects like parallax
  //     smoothTouch: 0.1, // Smoothness for touch devices
  //   });
  //   return () => smoother.kill(); // Cleanup on unmount
  // },[])
  
  return (
    <div>
      <Home />
    </div>
  )
}

export default App
