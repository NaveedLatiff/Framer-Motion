import React, { useEffect, useState } from 'react'
import './App.css'
import { motion, useAnimation, useScroll, useTransform } from "motion/react"

const App = () => {
  const { scrollYProgress } = useScroll()
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = useTransform(
    scrollYProgress,
    [0, 1],
    [circumference, 0]
  )
  // For toggle Btn
  let [On, setOn] = useState(false)
  let toggleBtn = () => {
    setOn(prev => !prev)
    console.log(On)
  }

  // To Animate One By One
    let first=useAnimation()
    let second=useAnimation()

  useEffect(()=>{
    async function sequence(){
       await first.start({
        x: 1000,
        rotate: 360,
        opacity: 0,
        transition: { duration: 2 }
      });
      await second.start({
        x: 1000,
        rotate: 360,
        opacity: 0,
        transition: { duration: 2 }
      });
    }
    sequence()

  },[])

  return (
    <div className='container'>
      <svg
        width="80"
        height="80"
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 999,
        }}
      >
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke="white"
          strokeWidth="6"
          strokeDasharray={circumference}
          style={{
            strokeDashoffset,
            rotate: -90,
            transformOrigin: "50% 50%",
          }}
        />
      </svg>
      <motion.div
        animate={{
          x: 1000,
          rotate: 360,
          transition: { duration: 2, delay: 2 },
          opacity: 0
        }}
        className='box'>

      </motion.div>
      <motion.div
        className='circle'
        animate={{
          x: 1000,
          rotate: 360,
          transition: { duration: 2, delay: 2 },
          opacity: 0
        }}
      >
      </motion.div>
      <motion.button
        className='animateBtn'
        whileHover={{
          scale: 1.5
        }}
        whileTap={{
          scale: 1.3
        }}
        onHoverStart={() => console.log('hover started!')}
      >Animate</motion.button>

      <motion.div
        className='box-2'
        initial={{ backgroundColor: "rgb(0, 255, 0)" }}
        whileInView={{
          backgroundColor: "rgb(255, 0, 0)",
          transition: { duration: 2 }
        }}
      />
      <button className='toggle'

        style={{
          border: "none",
          marginLeft: "50%",
          height: "30px",
          width: "40px",
          borderRadius: "12px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          padding: "4px",
        }}
        onClick={toggleBtn}
      >

        <motion.div
          style={{
            height: "100%",
            width: " 50%",
            borderRadius: "50%",
            backgroundColor: "purple",
          }}
          animate={{
            x: On ? 15 : 0
          }}
          transition={{
            type: "spring",
            bounce: 0.2,
          }}
        />
      </button>

        <motion.div className='seq one' animate={first}/>          
        <motion.div className='seq two' animate={second}/>

    </div>
  )
}
export default App
