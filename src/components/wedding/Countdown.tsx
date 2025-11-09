'use client'
import { useState, useEffect } from "react"

export default function Countdown() {

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    useEffect(() => {
      const targetDate = new Date("2025-11-30 12:00:00").getTime()
      const interval = setInterval(() => {
        const now = new Date().getTime()
        const distance = targetDate - now
  
        if (distance > 0) {
          setTimeLeft({
            days: Math.floor(distance / (1000 * 60 * 60 * 24)),
            hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((distance % (1000 * 60)) / 1000),
          })
        } else {
          clearInterval(interval)
        }
      }, 1000)
      return () => clearInterval(interval)
    }, [])
    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen text-center  bg-cover bg-center">
        {/* <div className="absolute inset-0 bg-black/50" /> */}
        <div className="relative z-10 space-y-6 px-4">
          <p className="text-lg" data-aos="fade-down">Gửi đến anh/chị, bạn</p>
          <h1 className="text-5xl sm:text-6xl font-playfair text-accent" data-aos="fade-up">San & Giang</h1>
          <p className="text-lg" data-aos="fade-right">Chúng ta có hẹn với nhau sau:</p>

          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {[
              { label: "Ngày", value: timeLeft.days },
              { label: "Giờ", value: timeLeft.hours },
              { label: "Phút", value: timeLeft.minutes },
              { label: "Giây", value: timeLeft.seconds },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/20 border border-accent/30 rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-lg"
              >
                <p className="text-2xl font-bold">{item.value}</p>
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}