import Lottie from 'lottie-react'
import { useEffect, useState } from 'react'

import animationData from '../public/intro.json'

export default function LottieIntro({ onComplete }: { onComplete: () => void }) {
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      handleIntroEnd()
    }, 4000)
    return () => clearTimeout(timer)
    //eslint-disable-next-line
  }, [onComplete])

  const handleIntroEnd = () => {
    setIsDone(true)

    setTimeout(() => {
      onComplete()
    }, 1000)
  }

  return (
    <div
      className={`fixed inset-0 z-50 bg-cream flex flex-col items-center justify-center transition-opacity duration-1000 ${
        isDone ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      onClick={handleIntroEnd}
    >
      <Lottie animationData={animationData} loop={false} className="w-[300px] h-[300px]" />
      <button
        className="absolute bottom-10 left-0 text-dark-green right-0 text-body-small hover:underline cursor-pointer"
        onClick={handleIntroEnd}
      >
        SKIP INTRO
      </button>
    </div>
  )
}
