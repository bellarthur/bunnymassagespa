"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { isChristmasPromoVisible } from "@/lib/christmas-promo"

export default function ChristmasPromo() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    setIsVisible(isChristmasPromoVisible())
  }, [])

  if (!isVisible) return null

  return (
    <section
      aria-labelledby="christmas-promo-title"
      className="container mx-auto px-4 py-10 md:px-6 md:py-16"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#5b0713] shadow-2xl md:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 flex flex-col items-start justify-center p-6 text-white sm:p-10 md:order-1 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-200">
            December 15–25, 2026 · Accra Branch
          </p>
          <h2
            id="christmas-promo-title"
            className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Christmas Special
            <span className="mt-1 block text-5xl font-bold text-amber-200 sm:text-6xl">
              20% OFF
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            Enjoy 20% off all massages in Accra.
            Choose an eligible massage and appointment date in the offer period
            when you book.
          </p>
          <Link
            href="#booking"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-200 px-7 py-3 text-center font-semibold text-[#4c0610] transition hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            Book Now
          </Link>
        </div>

        <div className="relative order-1 aspect-[1199/1312] md:order-2 md:aspect-auto md:min-h-[440px]">
          <Image
            src="/Luxurious%20Christmas%20Spa%20Retreat.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  )
}
