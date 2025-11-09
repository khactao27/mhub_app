'use client'

import { useState, useRef } from "react"
import Countdown from "@/components/wedding/Countdown";
import Profile from "@/components/wedding/Profile";
import Gallery from "@/components/wedding/Gallery";
import WeddingEvent from "@/components/wedding/WeddingEvent";
import Summary from "@/components/wedding/Summary";
import Reservation from "@/components/wedding/Reservation";
import Footer from "@/components/wedding/Footer";

import {
  FaMusic,
  FaPause
} from "react-icons/fa"

export default function Wedding() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div className="px-5">
      <audio ref={audioRef} src="/audio/backgrd.mp3" loop />
      <button
        onClick={toggleMusic}
        className="fixed bottom-4 right-4 z-50 bg-pink-600 text-white p-3 rounded-full shadow-lg hover:bg-pink-700 transition"
      >
        {isPlaying ? <FaPause /> : <FaMusic />}
      </button>

      <Countdown/>
      <Summary/>
      <Profile/>
      <WeddingEvent/>
      <Gallery/>
      <Reservation/>
      <Footer/>
    </div>
  )
}