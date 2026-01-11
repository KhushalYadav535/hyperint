"use client"

import { useState, useEffect } from "react"
import { Heart, Star, MapPin, Check, Flame, TrendingUp, Users, Menu, X } from "lucide-react"

export const reviewData = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    comment:
      "Maska ne meri fitness journey change kar di! Chatpata flavor is absolutely insane. Pure protein, zero guilt. Mere sab gym buddies ko recommend kiya ab!",
    verified: true,
    helpful: 42,
    date: "2 days ago",
    image: "P",
    color: "from-pink-400 to-rose-400",
    hasPhoto: true,
  },
  {
    id: 2,
    name: "Rahul Patel",
    location: "Bangalore",
    rating: 5,
    comment:
      "Finally a peanut butter that gets Indian taste! Not bland like imports. Chatpata twist is chef's kiss. Definitely buying again!",
    verified: true,
    helpful: 38,
    date: "1 week ago",
    image: "R",
    color: "from-blue-400 to-cyan-400",
    hasPhoto: false,
  },
  {
    id: 3,
    name: "Sneha Desai",
    location: "Pune",
    rating: 5,
    comment: "मेरी 6 साल की बेटी को भी पसंद आई! No added sugar, high protein. Best investment for my family's health.",
    verified: true,
    helpful: 56,
    date: "3 days ago",
    image: "S",
    color: "from-purple-400 to-pink-400",
    hasPhoto: true,
  },
  {
    id: 4,
    name: "Arjun Singh",
    location: "Delhi",
    rating: 5,
    comment: "Gym life gets real when you find perfect protein source. Maska Chatpata > All imports. Quality matters!",
    verified: true,
    helpful: 29,
    date: "5 days ago",
    image: "A",
    color: "from-amber-400 to-orange-400",
    hasPhoto: false,
  },
  {
    id: 5,
    name: "Neha Gupta",
    location: "Ahmedabad",
    rating: 4,
    comment:
      "Love it! Chatpata flavor is unique. Only reason not 5 stars: wish it was more affordable for regular use. Still worth every penny!",
    verified: true,
    helpful: 34,
    date: "1 week ago",
    image: "N",
    color: "from-green-400 to-emerald-400",
    hasPhoto: true,
  },
  {
    id: 6,
    name: "Vikram Reddy",
    location: "Hyderabad",
    rating: 5,
    comment:
      "Natural ingredients, authentic taste, high protein. This is what Indian brands should be making. Highly recommend!",
    verified: true,
    helpful: 47,
    date: "10 days ago",
    image: "V",
    color: "from-red-400 to-pink-400",
    hasPhoto: false,
  },
  {
    id: 7,
    name: "Anjali Verma",
    location: "Jaipur",
    rating: 5,
    comment:
      "Best peanut butter in India, hands down! Chatpata flavor is addictive. Perfect for toast, smoothies, everything!",
    verified: true,
    helpful: 51,
    date: "2 weeks ago",
    image: "A",
    color: "from-indigo-400 to-blue-400",
    hasPhoto: true,
  },
  {
    id: 8,
    name: "Rohan Mishra",
    location: "Kolkata",
    rating: 5,
    comment: "একটি সত্যিকারের দেশি পণ্য! High quality, tastes amazing. Supporting Indian brands never felt this good!",
    verified: true,
    helpful: 33,
    date: "3 weeks ago",
    image: "R",
    color: "from-teal-400 to-cyan-400",
    hasPhoto: false,
  },
  {
    id: 9,
    name: "Disha Kapoor",
    location: "Chennai",
    rating: 5,
    comment: "Perfect breakfast companion! Natural, nutritious, delicious. Maska is my go-to protein source now.",
    verified: true,
    helpful: 26,
    date: "4 days ago",
    image: "D",
    color: "from-orange-400 to-yellow-400",
    hasPhoto: true,
  },
  {
    id: 10,
    name: "Karan Malhotra",
    location: "Noida",
    rating: 5,
    comment: "Game changer for my diet! Chatpata Maska tastes premium, feels premium. No regrets!",
    verified: true,
    helpful: 44,
    date: "1 week ago",
    image: "K",
    color: "from-lime-400 to-green-400",
    hasPhoto: false,
  },
  {
    id: 11,
    name: "Meera Singh",
    location: "Lucknow",
    rating: 5,
    comment:
      "अपने बचपन का स्वाद! This peanut butter brings back memories while being super healthy. My kids actually ask for it!",
    verified: true,
    helpful: 63,
    date: "5 days ago",
    image: "M",
    color: "from-violet-400 to-purple-400",
    hasPhoto: true,
  },
  {
    id: 12,
    name: "Amit Sharma",
    location: "Surat",
    rating: 5,
    comment: "Business से फुरसत निकाल के खाऊं तो Maska! Perfect midnight snack. High protein, tasty, guilt-free.",
    verified: true,
    helpful: 39,
    date: "6 days ago",
    image: "AM",
    color: "from-fuchsia-400 to-pink-400",
    hasPhoto: false,
  },
  {
    id: 13,
    name: "Shreya Nair",
    location: "Kochi",
    rating: 4,
    comment:
      "Great quality and taste! The chatpata twist is what makes it different from international brands. Worth trying!",
    verified: true,
    helpful: 45,
    date: "1 week ago",
    image: "SN",
    color: "from-cyan-400 to-blue-400",
    hasPhoto: true,
  },
  {
    id: 14,
    name: "Abhishek Kumar",
    location: "Chandigarh",
    rating: 5,
    comment: "मैंने कई brands try किए, लेकिन Maska सबसे अच्छा है। Smooth texture, authentic flavor, best value!",
    verified: true,
    helpful: 52,
    date: "4 days ago",
    image: "AK",
    color: "from-sky-400 to-cyan-400",
    hasPhoto: false,
  },
  {
    id: 15,
    name: "Pooja Verma",
    location: "Nagpur",
    rating: 5,
    comment: "My post-workout routine is incomplete without Maska now! Mixes perfectly with milk, super creamy, 10/10!",
    verified: true,
    helpful: 58,
    date: "2 days ago",
    image: "PV",
    color: "from-rose-400 to-pink-400",
    hasPhoto: true,
  },
  {
    id: 16,
    name: "Sanjay Patel",
    location: "Vadodara",
    rating: 5,
    comment: "ગુજરાતી ફ્લેવર સાથે ગલોબલ ક્વોલિટી! This is what Indian food tech should look like.",
    verified: true,
    helpful: 41,
    date: "1 week ago",
    image: "SP",
    color: "from-orange-400 to-red-400",
    hasPhoto: false,
  },
  {
    id: 17,
    name: "Ritika Gupta",
    location: "Indore",
    rating: 5,
    comment:
      "Best investment for my fitness goals! Every spoonful tastes like health. Chatpata flavor keeps me coming back!",
    verified: true,
    helpful: 48,
    date: "3 days ago",
    image: "RG",
    color: "from-emerald-400 to-green-400",
    hasPhoto: true,
  },
  {
    id: 18,
    name: "Nikhil Bhat",
    location: "Bangalore",
    rating: 5,
    comment: "Tech पीढ़ी के लिए परफेक्ट प्रोडक्ट! Clean label, transparent sourcing, amazing taste. Branding also superb!",
    verified: true,
    helpful: 55,
    date: "5 days ago",
    image: "NB",
    color: "from-indigo-400 to-purple-400",
    hasPhoto: false,
  },
  {
    id: 19,
    name: "Kavya Sharma",
    location: "Thiruvananthapuram",
    rating: 5,
    comment: "എന്റെ കുടുംബത്തിന്റെ പ്രിയ ഭക്ഷ്യം! From Kerala to Mumbai, everyone loves it. Supporting Indian startup!",
    verified: true,
    helpful: 44,
    date: "6 days ago",
    image: "KS",
    color: "from-teal-400 to-emerald-400",
    hasPhoto: true,
  },
  {
    id: 20,
    name: "Deepak Rao",
    location: "Pune",
    rating: 5,
    comment:
      "Quality like international brands but with desi taste! No artificial ingredients, no regrets. Keep it up!",
    verified: true,
    helpful: 50,
    date: "4 days ago",
    image: "DR",
    color: "from-red-400 to-orange-400",
    hasPhoto: false,
  },
  {
    id: 21,
    name: "Swati Mishra",
    location: "Bhopal",
    rating: 5,
    comment: "मेरे बच्चों की सेहत के लिए सबसे अच्छा विकल्प! No refined sugar, high protein, tastes amazing. Mom approved!",
    verified: true,
    helpful: 46,
    date: "1 week ago",
    image: "SM",
    color: "from-pink-400 to-rose-400",
    hasPhoto: true,
  },
  {
    id: 22,
    name: "Aditya Pande",
    location: "Goa",
    rating: 4,
    comment:
      "Healthy indulgence at its finest! Perfect for my coastal beach body goals. Only wish it was more easily available everywhere.",
    verified: true,
    helpful: 37,
    date: "5 days ago",
    image: "AP",
    color: "from-cyan-400 to-blue-400",
    hasPhoto: false,
  },
]

// Stats data
const stats = {
  totalReviews: 2847,
  avgRating: 4.8,
  recommendedPercent: 96,
  totalCustomers: 12500,
  repeatPurchaseRate: 78,
  fiveStarPercent: 87,
}

// Live data component
function LiveStats() {
  const [viewers, setViewers] = useState(127)
  const [stock, setStock] = useState(342)
  const [timeLeft, setTimeLeft] = useState(3847)

  useEffect(() => {
    const interval = setInterval(() => {
      setViewers((prev) => Math.min(150, prev + Math.random() > 0.5 ? 1 : 0))
      setStock((prev) => Math.max(100, prev - Math.floor(Math.random() * 2)))
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 86400))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const hours = Math.floor(timeLeft / 3600)
  const minutes = Math.floor((timeLeft % 3600) / 60)

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center">
      <div className="flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 rounded-lg border border-primary/30">
        <Users className="w-4 h-4 text-primary animate-pulse" />
        <span className="text-sm font-semibold">{viewers} watching</span>
      </div>
      <div className="flex items-center gap-2 bg-gradient-to-r from-accent/10 to-primary/10 px-4 py-2 rounded-lg border border-accent/30">
        <Flame className="w-4 h-4 text-accent animate-glow-pulse" />
        <span className="text-sm font-semibold">Only {stock} left!</span>
      </div>
      <div className="flex items-center gap-2 bg-gradient-to-r from-secondary/10 to-accent/10 px-4 py-2 rounded-lg border border-secondary/30">
        <TrendingUp className="w-4 h-4 text-secondary" />
        <span className="text-sm font-semibold">
          Sale ends: {hours}h {minutes}m
        </span>
      </div>
    </div>
  )
}

// Variation 1: 3D Floating Cards with Parallax
function Variation1() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/20 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">3D Floating Cards</h2>
        <p className="text-center text-foreground/70 mb-12">Hover to see the parallax effect</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewData.slice(0, 6).map((review) => (
            <div
              key={review.id}
              onMouseEnter={() => setHoveredId(review.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group relative transition-all duration-500 ${
                hoveredId === review.id ? "scale-105 shadow-2xl" : "shadow-lg"
              }`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-75 rounded-xl blur group-hover:blur-lg group-hover:opacity-100 transition duration-500"></div>
              <div className="relative bg-card rounded-xl p-6 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {review.image}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{review.name}</h3>
                      <p className="text-xs text-foreground/60">{review.location}</p>
                    </div>
                  </div>
                  {review.verified && <Check className="w-5 h-5 text-green-500" />}
                </div>

                <div className="flex gap-1 mb-3">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                </div>

                <p className="text-sm text-foreground/80 mb-4 flex-grow italic">"{review.comment}"</p>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <button className="flex items-center gap-2 text-xs font-semibold text-foreground/70 hover:text-primary transition-colors group/heart">
                    <Heart className="w-4 h-4 group-hover/heart:fill-primary" />
                    {review.helpful}
                  </button>
                  <span className="text-xs text-foreground/50">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 2: Netflix-Style Carousel
function Variation2() {
  const [scrollPos, setScrollPos] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-foreground to-secondary/30 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-2 text-accent">Netflix Reviews</h2>
        <p className="text-accent/80 mb-8">Swipe through customer experiences</p>

        <div
          className="overflow-x-auto pb-4 scroll-smooth"
          onScroll={(e) => setScrollPos((e.target as HTMLDivElement).scrollLeft)}
        >
          <div className="flex gap-6 pb-4">
            {reviewData.map((review) => (
              <div key={review.id} className="flex-shrink-0 w-80 group cursor-pointer">
                <div className="relative bg-gradient-to-br from-primary/80 to-secondary/80 rounded-xl overflow-hidden aspect-video flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="relative z-10 text-center text-white p-6 flex flex-col justify-between h-full">
                    <div className="flex gap-1 justify-center">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                        ))}
                    </div>
                    <div>
                      <p className="text-sm mb-4 line-clamp-3">"{review.comment}"</p>
                      <p className="font-bold">{review.name}</p>
                      <p className="text-xs opacity-75 flex items-center justify-center gap-1 mt-2">
                        <MapPin className="w-3 h-3" /> {review.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Variation 3: Instagram Stories Grid
function Variation3() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-2 text-primary">Instagram Stories Grid</h2>
        <p className="text-center text-foreground/70 mb-12">Click to expand stories</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {reviewData.map((review) => (
            <div
              key={review.id}
              onClick={() => setExpandedId(expandedId === review.id ? null : review.id)}
              className="cursor-pointer group relative aspect-square rounded-lg overflow-hidden border-2 border-primary/30 hover:border-primary transition-all duration-300"
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${review.color} flex items-center justify-center p-4 relative`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2 font-bold text-2xl text-white group-hover:scale-110 transition-transform duration-300">
                    {review.image}
                  </div>
                  <p className="text-white font-bold text-sm">{review.name}</p>
                  <div className="flex gap-1 justify-center mt-2">
                    {Array(review.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                      ))}
                  </div>
                </div>
              </div>

              {expandedId === review.id && (
                <div className="absolute inset-0 bg-card z-50 p-4 flex flex-col justify-between rounded-lg animate-scale-in">
                  <div>
                    <p className="text-xs font-semibold text-foreground mb-3">{review.comment}</p>
                    <p className="text-xs text-foreground/60">
                      {review.location} • {review.date}
                    </p>
                  </div>
                  <button className="bg-primary text-primary-foreground py-2 rounded-lg text-xs font-semibold hover:bg-secondary transition-colors">
                    Like
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 4: Glassmorphism Cards
function Variation4() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Glassmorphism Cards</h2>
        <p className="text-center text-foreground/70 mb-12">Premium frosted glass effect</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewData.slice(0, 6).map((review) => (
            <div
              key={review.id}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                  >
                    {review.image}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{review.name}</h3>
                    <p className="text-xs text-foreground/60">{review.location}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array(review.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
              </div>

              <p className="text-sm text-foreground/80 mb-6 leading-relaxed">"{review.comment}"</p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button className="flex items-center gap-2 text-xs font-semibold text-foreground/70 hover:text-primary transition-colors">
                  <Heart className="w-4 h-4" />
                  {review.helpful}
                </button>
                <span className="text-xs text-foreground/50">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 5: Bento Grid Layout
function Variation5() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Bento Grid Layout</h2>
        <p className="text-center text-foreground/70 mb-12">Masonry style reviews</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-max gap-4">
          {/* Large stats card */}
          <div className="lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl p-8 border border-primary/30">
            <div className="h-full flex flex-col justify-center">
              <div className="text-6xl font-bold text-primary mb-2">{stats.avgRating}</div>
              <p className="text-2xl font-semibold text-foreground mb-4">Average Rating</p>
              <p className="text-foreground/70">Based on {stats.totalReviews.toLocaleString()} reviews</p>
              <div className="flex gap-2 mt-6">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                  ))}
              </div>
            </div>
          </div>

          {/* Small review cards */}
          {reviewData.slice(0, 5).map((review) => (
            <div
              key={review.id}
              className="bg-card rounded-xl p-4 border border-border/50 hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold mb-3`}
              >
                {review.image}
              </div>
              <h4 className="font-bold text-sm text-foreground mb-1">{review.name}</h4>
              <div className="flex gap-1 mb-2">
                {Array(review.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-xs text-foreground/70 line-clamp-2">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 6: Animated Timeline Reviews
function Variation6() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Animated Timeline</h2>
        <p className="text-center text-foreground/70 mb-12">Customer journey over time</p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent transform -translate-x-1/2"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {reviewData.slice(0, 5).map((review, idx) => (
              <div key={review.id} className={`flex gap-8 ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className="w-1/2">
                  <div
                    className={`bg-card rounded-lg p-6 border-2 ${idx % 2 === 0 ? "border-primary" : "border-secondary"} shadow-lg hover:shadow-xl transition-shadow duration-300`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold`}
                      >
                        {review.image}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{review.name}</h4>
                        <p className="text-xs text-foreground/60">{review.date}</p>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/80 mb-3">{review.comment}</p>
                    <div className="flex gap-1">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                    </div>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="w-0 flex justify-center items-start pt-6">
                  <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg animate-scale-in"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Variation 7: Card Flip Reveal
function Variation7() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set())

  const toggleFlip = (id: number) => {
    const newFlipped = new Set(flipped)
    if (newFlipped.has(id)) {
      newFlipped.delete(id)
    } else {
      newFlipped.add(id)
    }
    setFlipped(newFlipped)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">Card Flip Reveal</h2>
        <p className="text-center text-foreground/70 mb-12">Click cards to reveal reviews</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewData.slice(0, 6).map((review) => (
            <div key={review.id} onClick={() => toggleFlip(review.id)} className="h-64 cursor-pointer perspective">
              <div
                className={`relative w-full h-full transition-transform duration-500 transform-gpu ${
                  flipped.has(review.id) ? "[transform:rotateY(180deg)]" : ""
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped.has(review.id) ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front */}
                <div
                  className="absolute w-full h-full bg-gradient-to-br from-primary to-secondary rounded-xl p-6 flex flex-col justify-center items-center text-center text-white shadow-lg"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div
                    className={`w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold mb-4`}
                  >
                    {review.image}
                  </div>
                  <h3 className="text-lg font-bold">{review.name}</h3>
                  <p className="text-sm opacity-80">{review.location}</p>
                  <p className="text-sm mt-4">Click to read review</p>
                </div>

                {/* Back */}
                <div
                  className="absolute w-full h-full bg-card rounded-xl p-6 flex flex-col justify-between border-2 border-primary/50"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <div>
                    <div className="flex gap-1 mb-3">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                    </div>
                    <p className="text-sm text-foreground/80">{review.comment}</p>
                  </div>
                  <p className="text-xs text-foreground/50">Click to flip back</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 8: Tinder-Style Swipe Cards
function Variation8() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swiped, setSwiped] = useState<Set<number>>(new Set())

  const handleSwipe = (direction: "left" | "right") => {
    const newSwiped = new Set(swiped)
    newSwiped.add(reviewData[currentIndex].id)
    setSwiped(newSwiped)
    setCurrentIndex((prev) => (prev + 1) % reviewData.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/10 p-8 flex items-center justify-center">
      <div className="max-w-md w-full">
        <h2 className="text-4xl font-bold text-center mb-2 text-primary">Tinder-Style Swipe</h2>
        <p className="text-center text-foreground/70 mb-12">Swipe to explore reviews</p>

        <div className="relative h-96 flex items-center justify-center">
          {reviewData.map((review, idx) => {
            const offset = idx - currentIndex
            const isActive = offset === 0
            const distance = Math.abs(offset)

            return (
              <div
                key={review.id}
                className={`absolute w-full h-full transition-all duration-500 ${
                  isActive ? "scale-100 opacity-100 z-10" : "scale-95 opacity-50 z-0"
                }`}
                style={{
                  transform: `translateY(${offset * 20}px) scale(${1 - distance * 0.05})`,
                }}
              >
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 h-full border-2 border-primary/50 flex flex-col justify-between backdrop-blur-sm">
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

                  <div>
                    <div className="flex gap-1 mb-4">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                    </div>
                    <p className="text-foreground/80 text-lg italic mb-6">"{review.comment}"</p>
                  </div>

                  {isActive && (
                    <div className="flex gap-4 justify-center">
                      <button
                        onClick={() => handleSwipe("left")}
                        className="px-8 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors"
                      >
                        Skip
                      </button>
                      <button
                        onClick={() => handleSwipe("right")}
                        className="px-8 py-2 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-secondary transition-colors"
                      >
                        Like
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-center text-foreground/60 mt-8 text-sm">
          {swiped.size} / {reviewData.length} reviewed
        </p>
      </div>
    </div>
  )
}

// Variation 9: Floating Bubble Reviews
function Variation9() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 p-8 overflow-hidden relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary relative z-10">Floating Bubble Reviews</h2>
        <p className="text-center text-foreground/70 mb-12 relative z-10">Organic bubble layout</p>

        <div className="relative h-96 flex items-center justify-center">
          {reviewData.slice(0, 8).map((review, idx) => {
            const angle = (idx / 8) * Math.PI * 2
            const radius = 150
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius

            return (
              <div
                key={review.id}
                className="absolute group cursor-pointer"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                <div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/80 to-secondary/80 shadow-lg flex items-center justify-center text-white font-bold text-2xl hover:scale-110 transition-transform duration-300 relative overflow-hidden animate-float"
                  style={{
                    animationDelay: `${idx * 0.1}s`,
                  }}
                >
                  {review.image}
                  <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="absolute top-28 left-1/2 transform -translate-x-1/2 bg-card rounded-lg p-2 min-w-max shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs pointer-events-none border border-border/50 backdrop-blur-sm">
                  <p className="font-bold text-foreground text-center">{review.name}</p>
                  <div className="flex gap-1 justify-center mt-1">
                    {Array(review.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="w-2 h-2 fill-primary text-primary" />
                      ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Variation 10: Neon Glow Cyber Cards
function Variation10() {
  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-neon-glow">
          Neon Glow Cyber
        </h2>
        <p className="text-center text-slate-400 mb-12">Futuristic cyber aesthetic</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewData.slice(0, 6).map((review) => (
            <div key={review.id} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-75 rounded-lg blur group-hover:opacity-100 transition duration-500 animate-glow-pulse"></div>
              <div className="relative bg-slate-900 rounded-lg p-6 border border-primary/50 h-full flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-lg`}
                  >
                    {review.image}
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">{review.name}</h3>
                    <p className="text-xs text-primary/60">{review.location}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                </div>

                <p className="text-sm text-slate-300 mb-6 flex-grow italic">"{review.comment}"</p>

                <div className="flex items-center justify-between pt-4 border-t border-primary/20">
                  <button className="flex items-center gap-2 text-xs font-semibold text-primary hover:text-secondary transition-colors">
                    <Heart className="w-4 h-4" />
                    {review.helpful}
                  </button>
                  <span className="text-xs text-primary/50">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Variation 11: Vintage Newspaper Style
function Variation11() {
  return (
    <div
      className="min-h-screen bg-yellow-50 p-8"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,.05) 2px, rgba(0,0,0,.05) 4px)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="border-8 border-black bg-yellow-100 p-8">
          <div className="text-center mb-8 pb-6 border-b-4 border-black">
            <h1 className="text-5xl font-black text-black mb-2">MASKA TIMES</h1>
            <p className="text-xl text-black font-bold">PEANUT BUTTER GAZETTE</p>
            <p className="text-sm text-black mt-2">CHATPATA EDITION | DECEMBER 2024</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {reviewData.slice(0, 3).map((review, idx) => (
              <div
                key={review.id}
                className={`border-2 border-black p-4 ${idx === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <div className="font-black text-lg mb-2 text-black leading-tight">
                  "{review.comment.substring(0, 50)}..."
                </div>
                <div className="text-xs font-bold text-black mb-2">
                  By {review.name} | {review.location}
                </div>
                <div className="flex gap-1 mb-2">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-black text-black" />
                    ))}
                </div>
                <p className="text-xs text-black border-t-2 border-black pt-2">Quality • Taste • Trust</p>
              </div>
            ))}
          </div>

          <div className="bg-black text-yellow-100 p-4 font-bold mb-6">
            <p className="text-center">READER TESTIMONIALS SECTION</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {reviewData.slice(3, 7).map((review) => (
              <div key={review.id} className="border border-black p-3 text-xs">
                <p className="font-bold text-black mb-1">{review.name}</p>
                <p className="text-black line-clamp-2">{review.comment}</p>
                <div className="flex gap-1 mt-2">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-2 h-2 fill-black text-black" />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Variation 12: Minimalist Apple-Style
function Variation12() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-center text-7xl font-bold text-black mb-4">Maska</h2>
          <p className="text-center text-3xl font-light text-gray-600">Customer Stories</p>
        </div>

        <div className="space-y-8">
          {reviewData.slice(0, 6).map((review) => (
            <div
              key={review.id}
              onClick={() => setSelectedId(selectedId === review.id ? null : review.id)}
              className={`cursor-pointer transition-all duration-300 ${selectedId === review.id ? "border-l-4 border-primary pl-8" : "border-l-4 border-gray-300 pl-8"}`}
            >
              <div className="flex items-start gap-6">
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-2xl flex-shrink-0`}
                >
                  {review.image}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-2xl font-semibold text-black">{review.name}</h3>
                    <div className="flex gap-1">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-3">{review.location}</p>

                  {(selectedId === review.id || true) && (
                    <p className="text-xl leading-relaxed text-gray-700">{review.comment}</p>
                  )}

                  <p className="text-gray-400 text-sm mt-4">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Main component
export default function MaskaShowcase() {
  const [activeVariation, setActiveVariation] = useState(1)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const variations = [
    "3D Cards",
    "Netflix",
    "Stories",
    "Glass",
    "Bento",
    "Timeline",
    "Flip",
    "Tinder",
    "Bubbles",
    "Neon",
    "Newspaper",
    "Minimalist",
  ]

  const renderVariation = () => {
    switch (activeVariation) {
      case 1:
        return <Variation1 />
      case 2:
        return <Variation2 />
      case 3:
        return <Variation3 />
      case 4:
        return <Variation4 />
      case 5:
        return <Variation5 />
      case 6:
        return <Variation6 />
      case 7:
        return <Variation7 />
      case 8:
        return <Variation8 />
      case 9:
        return <Variation9 />
      case 10:
        return <Variation10 />
      case 11:
        return <Variation11 />
      case 12:
        return <Variation12 />
      default:
        return <Variation1 />
    }
  }

  return (
    <div className="w-full">
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-background via-cream/50 to-background backdrop-blur-lg border-b border-primary/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                M
              </div>
              <span className="font-bold text-xl text-primary hidden md:block">Maska Showcase</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2 flex-wrap justify-center">
              {variations.map((name, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => {
                    setActiveVariation(idx + 1)
                    setMobileMenuOpen(false)
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                    activeVariation === idx + 1
                      ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105"
                      : "bg-white/10 text-foreground hover:bg-white/20 hover:text-primary"
                  }`}
                >
                  {idx + 1}. {name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-primary/20 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Stats display */}
            <div className="hidden md:flex items-center gap-2 text-xs">
              <div className="text-right">
                <p className="font-bold text-primary">{stats.avgRating}</p>
                <p className="text-foreground/60">Rating</p>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 grid grid-cols-3 gap-2">
              {variations.map((name, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => {
                    setActiveVariation(idx + 1)
                    setMobileMenuOpen(false)
                  }}
                  className={`px-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeVariation === idx + 1
                      ? "bg-gradient-to-r from-primary to-secondary text-white"
                      : "bg-white/10 text-foreground hover:bg-white/20"
                  }`}
                >
                  {idx + 1}. {name}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Live Stats Section */}
      <div className="bg-gradient-to-b from-cream/30 to-transparent py-6 border-b border-primary/10">
        <LiveStats />
      </div>

      {/* Current Variation Display */}
      {renderVariation()}

      {/* Footer */}
      <footer className="bg-card border-t border-border/50 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <p className="text-foreground/70 mb-2">Maska Peanut Butter Showcase • 12 Creative Review Variations</p>
          <p className="text-sm text-foreground/60">
            Built with React, Tailwind CSS, and Lucide Icons • 22 Premium Reviews • Production-ready quality
          </p>
        </div>
      </footer>
    </div>
  )
}
