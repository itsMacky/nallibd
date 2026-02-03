"use client"

import { useState, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import confetti from "canvas-confetti"
import { Flame, MoveRight } from "lucide-react"
import Button from "../Button"

const confettiColors = ["#ff8fab", "#ffb3c6", "#fca5a5", "#e9a8ff", "#ffd166"]

// 🎈 Balloons component
function Balloons() {
  const balloons = Array.from({ length: 10 })
  return (
    <div className="absolute inset-0 pointer-events-none">
      {balloons.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -200, opacity: 0 }}
          animate={{ y: "100vh", opacity: 1 }}
          transition={{
            duration: 4 + Math.random() * 2,
            delay: i * 0.3,
            ease: "easeOut",
          }}
          className="absolute top-0 text-4xl"
          style={{ left: `${Math.random() * 90}%` }}
        >
          🎈
        </motion.div>
      ))}
    </div>
  )
}

export default function CakeScreen({ onNext }) {
  const [lit, setLit] = useState(false)
  const [blown, setBlown] = useState(false)
  const audioRef = useRef(null)

  const lightCandle = () => {
    if (lit) return
    setLit(true)
    setTimeout(() => burst(), 600)

    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log(err))
    }
  }

  const blowCandle = () => {
    if (!lit || blown) return
    setBlown(true)
  }

  const burst = () => {
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: confettiColors,
    })
  }

  return (
    <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10">
      {/* 🎶 Hidden audio element */}
      <audio ref={audioRef} src="/music/HappyBirthday.mp3" loop />

      {/* 🎈 Balloons appear when lit */}
      {lit && <Balloons />}

      <motion.div
        className="relative z-10 left-0 w-full text-center text-3xl md:text-4xl font-semibold text-secondary drop-shadow leading-tight px-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={lit ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 1, ease: "easeOut", delay: lit ? 0.5 : 0 }}
      >
        Happy Birthday, Ankii!
      </motion.div>

      <div className="relative flex flex-col items-center gap-8 w-full">
        <div className="relative h-72 bg-linear-to-b from-white/80 to-rose-200 w-full flex items-end justify-center rounded-[40px] shadow-inner pb-10">
          <Cake lit={lit} blown={blown} />
        </div>

        <AnimatePresence mode="wait">
          {!lit ? (
            <motion.div
              key="light"
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Button onClick={lightCandle} className="bg-[#ffccd3] text-secondary">
                <Flame size={18} className="mb-0.5" />
                Light the Candle
              </Button>
            </motion.div>
          ) : !blown ? (
            <motion.div
              key="blow"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Button onClick={blowCandle} className="bg-[#ffccd3] text-secondary">
                Blow the Candle
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="next"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Button onClick={onNext} className="bg-[#ffccd3] text-secondary">
                Next
                <MoveRight size={18} className="mt-0.5" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Cake({ lit, blown }) {
  return (
    <div className="flex flex-col items-center">
      <div className="cake">
        <div className="plate"></div>
        <div className="layer layer-bottom"></div>
        <div className="layer layer-middle"></div>
        <div className="layer layer-top"></div>
        <div className="icing"></div>
        <div className="drip drip1"></div>
        <div className="drip drip2"></div>
        <div className="drip drip3"></div>
        <div className="candle">
          {lit && !blown && (
            <motion.div
              initial={{ opacity: 0, scaleY: 0.2, y: 10 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.2, y: 10 }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1.0] }}
              className="flame"
            ></motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
