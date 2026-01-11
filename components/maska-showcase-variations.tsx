"use client"

import { useState } from "react"
import { Heart, Star, MapPin, Check } from "lucide-react"
import { reviewData } from "./maska-showcase"

// Variation 13: Gradient Mesh Background
export function Variation13() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Gradient Mesh</h2>
        <p className="text-center text-foreground/70 mb-12">Smooth flowing background</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewData.slice(0, 6).map((review) => (
            <div
              key={review.id}
              className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 hover:bg-white/60 transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold`}
                >
                  {review.image}
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{review.name}</h3>
                  <p className="text-xs text-foreground/60">{review.location}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array(review.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-sm text-foreground/80">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 14: Staggered Reveals
export function Variation14() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Staggered Reveals</h2>
        <p className="text-center text-foreground/70 mb-12">Sequential animation entrance</p>

        <div className="space-y-6">
          {reviewData.slice(0, 8).map((review, idx) => (
            <div
              key={review.id}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${idx * 100}ms`,
              }}
            >
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                    >
                      {review.image}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-foreground">{review.name}</h3>
                        {review.verified && <Check className="w-4 h-4 text-green-500" />}
                      </div>
                      <p className="text-xs text-foreground/60 mb-2">{review.location}</p>
                      <div className="flex gap-1 mb-2">
                        {Array(review.rating)
                          .fill(0)
                          .map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                          ))}
                      </div>
                      <p className="text-sm text-foreground/80">{review.comment}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-xs font-semibold">{review.helpful}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 15: Accordion Reviews
export function Variation15() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Accordion Reviews</h2>
        <p className="text-center text-foreground/70 mb-12">Click to expand</p>

        <div className="space-y-3">
          {reviewData.slice(0, 8).map((review) => (
            <div key={review.id} className="border border-primary/30 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === review.id ? null : review.id)}
                className="w-full px-6 py-4 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold`}
                  >
                    {review.image}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-foreground">{review.name}</p>
                    <div className="flex gap-1">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                        ))}
                    </div>
                  </div>
                </div>
                <div className={`transform transition-transform ${expandedId === review.id ? "rotate-180" : ""}`}>
                  ▼
                </div>
              </button>

              {expandedId === review.id && (
                <div className="px-6 py-4 bg-card border-t border-primary/20">
                  <p className="text-sm text-foreground/80 mb-3">{review.comment}</p>
                  <div className="flex items-center justify-between text-xs text-foreground/60">
                    <span>{review.location}</span>
                    <button className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Heart className="w-4 h-4" />
                      {review.helpful}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 16: Horizontal Scroll Carousel
export function Variation16() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Horizontal Carousel</h2>
        <p className="text-center text-foreground/70 mb-12">Smooth horizontal scroll</p>

        <div className="overflow-x-auto pb-4 scroll-smooth">
          <div className="flex gap-6 pb-4">
            {reviewData.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-72 bg-gradient-to-br from-card to-card/80 rounded-2xl p-6 border border-primary/30 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold`}
                  >
                    {review.image}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{review.name}</h3>
                    <p className="text-xs text-foreground/60 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {review.location}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                </div>
                <p className="text-sm text-foreground/80 mb-4 line-clamp-3">{review.comment}</p>
                <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-secondary transition-colors">
                  Read More
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Variation 17: Matrix Grid Layout
export function Variation17() {
  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Matrix Layout
        </h2>
        <p className="text-center text-slate-400 mb-12">Data visualization inspired</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviewData.slice(0, 12).map((review) => (
            <div
              key={review.id}
              className="group relative bg-slate-900 border border-primary/30 rounded-lg p-4 hover:border-primary/60 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold mb-3`}
                >
                  {review.image}
                </div>
                <h3 className="font-bold text-primary text-sm mb-1">{review.name}</h3>
                <p className="text-xs text-slate-400 mb-2">{review.location}</p>
                <div className="flex gap-1 mb-2">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 18: Wave Animation
export function Variation18() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Wave Animation</h2>
        <p className="text-center text-foreground/70 mb-12">Flowing wave effect</p>

        <div className="space-y-4">
          {reviewData.slice(0, 10).map((review, idx) => (
            <div
              key={review.id}
              className="animate-wave"
              style={{
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-5 border-l-4 border-primary flex gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                >
                  {review.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-foreground">{review.name}</h3>
                    <div className="flex gap-1">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                        ))}
                    </div>
                  </div>
                  <p className="text-xs text-foreground/60 mb-2">{review.location}</p>
                  <p className="text-sm text-foreground/80">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 19: Spotlight Effect
export function Variation19() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  return (
    <div
      className="min-h-screen bg-slate-950 p-8 relative overflow-hidden"
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
    >
      <div
        className="absolute w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"
        style={{
          left: `${mousePos.x - 192}px`,
          top: `${mousePos.y - 192}px`,
          transition: "all 0.3s ease-out",
        }}
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Spotlight Effect</h2>
        <p className="text-center text-slate-400 mb-12">Follow your mouse</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewData.slice(0, 6).map((review) => (
            <div
              key={review.id}
              className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold`}
                >
                  {review.image}
                </div>
                <div>
                  <h3 className="font-bold text-slate-200">{review.name}</h3>
                  <p className="text-xs text-slate-400">{review.location}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array(review.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-sm text-slate-300">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 20: Parallax Scroll Cards
export function Variation20() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Parallax Scroll</h2>
        <p className="text-center text-foreground/70 mb-12">Depth scrolling effect</p>

        <div className="space-y-12">
          {reviewData.slice(0, 6).map((review, idx) => (
            <div key={review.id} className={`flex items-center gap-8 ${idx % 2 === 1 ? "flex-row-reverse" : ""}`}>
              <div className="flex-1">
                <div className="bg-card rounded-2xl p-8 border border-primary/30 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white text-2xl font-bold`}
                    >
                      {review.image}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{review.name}</h3>
                      <p className="text-sm text-foreground/60">{review.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array(review.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                  </div>
                  <p className="text-foreground/80 leading-relaxed">{review.comment}</p>
                </div>
              </div>
              <div className="hidden lg:block flex-1 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-primary/30"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 21: Stacked Cards
export function Variation21() {
  return (
    <div className="min-h-screen bg-background p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Stacked Cards</h2>
        <p className="text-center text-foreground/70 mb-12">Depth card stacking</p>

        <div className="relative h-96">
          {reviewData.slice(0, 5).map((review, idx) => (
            <div
              key={review.id}
              className="absolute w-full transition-all duration-500 hover:scale-105"
              style={{
                transform: `translateY(${idx * 12}px) translateX(${idx * 8}px) scale(${1 - idx * 0.03})`,
                zIndex: 10 - idx,
              }}
            >
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/30 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-lg`}
                  >
                    {review.image}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{review.name}</h3>
                    <p className="text-sm text-foreground/60">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                </div>
                <p className="text-foreground/80 italic">"{review.comment}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 22: Enhanced Grid Layout
export function Variation22() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/10 p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Enhanced Grid+</h2>
        <p className="text-center text-foreground/70 mb-12">Dynamic responsive grid</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-max">
          {reviewData.slice(0, 12).map((review, idx) => (
            <div
              key={review.id}
              className={`group ${idx === 0 ? "lg:col-span-2 lg:row-span-2" : idx === 5 ? "lg:col-span-2" : ""}`}
            >
              <div className="h-full bg-gradient-to-br from-card to-card/80 rounded-xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                  >
                    {review.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground truncate">{review.name}</h3>
                    <p className="text-xs text-foreground/60">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                </div>
                <p className="text-sm text-foreground/80 line-clamp-3">{review.comment}</p>
                <button className="mt-4 w-full py-2 bg-primary/10 text-primary rounded-lg text-xs font-semibold hover:bg-primary/20 transition-colors">
                  View Full Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 23: Social Media Feed Style
export function Variation23() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Social Feed</h2>
        <p className="text-center text-foreground/70 mb-12">Twitter/X style reviews</p>

        <div className="space-y-4">
          {reviewData.slice(0, 10).map((review) => (
            <div
              key={review.id}
              className="bg-card border border-primary/20 rounded-2xl p-6 hover:bg-card/80 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                >
                  {review.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-foreground">{review.name}</h3>
                    {review.verified && <Check className="w-4 h-4 text-primary" />}
                  </div>
                  <p className="text-xs text-foreground/60">
                    @{review.location.toLowerCase()} • {review.date}
                  </p>
                </div>
                <button className="text-foreground/60 hover:text-primary transition-colors">⋯</button>
              </div>

              <p className="text-foreground/90 mb-4 leading-relaxed">"{review.comment}"</p>

              <div className="flex gap-1 mb-4">
                {Array(review.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
              </div>

              <div className="flex justify-between pt-4 border-t border-primary/10 text-foreground/60 text-xs">
                <button className="hover:text-primary transition-colors flex items-center gap-2">💬 Reply</button>
                <button className="hover:text-primary transition-colors flex items-center gap-2">🔄 Repost</button>
                <button className="hover:text-primary transition-colors group/like flex items-center gap-2">
                  <Heart className="w-4 h-4 group-hover/like:fill-red-500 group-hover/like:text-red-500" />
                  {review.helpful}
                </button>
                <button className="hover:text-primary transition-colors">📤 Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 24: Premium Luxury Design
export function Variation24() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-6xl font-bold text-white mb-2">Maska Premium</h2>
          <p className="text-xl text-gray-400">Curated Customer Experiences</p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {reviewData.slice(0, 6).map((review, idx) => (
            <div key={review.id} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-25 rounded-2xl blur-xl group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-black rounded-2xl p-8 border border-gray-800 group-hover:border-primary/50 transition-all duration-300">
                {/* Luxury header */}
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white text-xl font-bold`}
                      >
                        {review.image}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full border-2 border-black"></div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{review.name}</h3>
                      <p className="text-sm text-gray-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {review.location}
                      </p>
                    </div>
                  </div>
                  {review.verified && <Check className="w-6 h-6 text-primary" />}
                </div>

                {/* Rating */}
                <div className="flex gap-2 mb-6">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                </div>

                {/* Review text */}
                <p className="text-gray-200 italic leading-relaxed mb-6">"{review.comment}"</p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-800">
                  <span className="text-xs text-gray-500">{review.date}</span>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-semibold">
                    <Heart className="w-4 h-4" />
                    {review.helpful}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
