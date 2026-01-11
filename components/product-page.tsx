"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Heart, Share2, ShoppingCart, Star, TrendingUp, Users, MapPin, ChevronDown, Check, Sparkles, ArrowRight, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import MaskaShowcase from "@/components/maska-showcase"

export default function ProductPage() {
  const [selectedVariant, setSelectedVariant] = useState("original")
  const [liked, setLiked] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Live Social Proof Data
  const liveData = {
    viewers: Math.floor(Math.random() * 50) + 85,
    purchases24h: Math.floor(Math.random() * 120) + 234,
    ratingDist: { 5: 68, 4: 20, 3: 8, 2: 2, 1: 2 },
    cityStats: [
      { city: "Delhi", purchases: 342, percentage: 28 },
      { city: "Mumbai", purchases: 298, percentage: 24 },
      { city: "Bangalore", purchases: 267, percentage: 22 },
      { city: "Pune", purchases: 165, percentage: 13 },
      { city: "Chennai", purchases: 128, percentage: 13 },
    ],
    stockLeft: Math.floor(Math.random() * 30) + 145,
  }

  const variants = [
    { id: "original", name: "Original", price: "₹299", image: "/peanut-butter-jar.png" },
    { id: "spicy", name: "Extra Spicy", price: "₹299", image: "/spicy-peanut-butter-jar.jpg" },
    { id: "creamy", name: "Creamy", price: "₹349", image: "/creamy-peanut-butter-jar.jpg" },
  ]

  const faqs = [
    {
      q: "What makes Maska Peanut Butter different?",
      a: "Maska combines traditional desi flavors with modern nutrition. Our chatpata masala blend adds authentic Indian spice without compromising quality.",
    },
    {
      q: "Is it made from 100% peanuts?",
      a: "Yes! Maska Peanut Butter contains 100% roasted peanuts with just a pinch of salt and our secret masala blend. No added sugars or preservatives.",
    },
    {
      q: "How should I store it?",
      a: "Store in a cool, dry place. Refrigerate after opening for extended freshness. Natural peanut oil separation is normal.",
    },
    {
      q: "Is it suitable for keto diet?",
      a: "With minimal carbs and high protein, Maska is perfect for keto lifestyles.",
    },
    {
      q: "Do you ship internationally?",
      a: "Currently, we ship across India. International shipping coming soon!",
    },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <div className="w-full bg-background min-h-screen overflow-hidden">
      {/* Premium Navbar with Glassmorphism */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-dark border-b border-white/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/30">
                M
              </div>
              <span className="font-bold text-xl text-foreground hidden md:block">Maska</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#product" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Product
              </a>
              <a href="#reviews" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Reviews
              </a>
              <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </a>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4" />
              Order Now
            </motion.button>
          </div>
            </div>
      </motion.nav>

      {/* Hero Product Section with Parallax */}
      <motion.div
        ref={heroRef}
        style={{ opacity, scale }}
        className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.15) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.15) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,var(--background))]" />
            </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Product Images with 3D Effect */}
            <motion.div
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col gap-6 lg:sticky lg:top-24"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="relative glass-dark rounded-3xl p-12 lg:p-16 aspect-square flex items-center justify-center border border-white/10 backdrop-blur-xl">
                  <motion.img
                    src={variants.find((v) => v.id === selectedVariant)?.image || "/placeholder.svg"}
                    alt="Maska Peanut Butter - Premium Chatpata Peanut Butter"
                    className="w-4/5 h-4/5 object-contain drop-shadow-2xl gpu-accelerated"
                    animate={{ rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    loading="eager"
                    fetchPriority="high"
                    width={500}
                    height={500}
                  />
                  {/* Floating particles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-primary/40 rounded-full"
                      animate={{
                        x: [0, Math.random() * 100 - 50],
                        y: [0, Math.random() * 100 - 50],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Variant Thumbnails */}
              <motion.div
                variants={itemVariants}
                className="flex gap-3 justify-center"
              >
                {variants.map((v) => (
                  <motion.button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative w-24 h-24 rounded-2xl p-3 border-2 transition-all duration-300 backdrop-blur-sm overflow-hidden ${
                      selectedVariant === v.id
                        ? "border-primary bg-primary/20 shadow-lg shadow-primary/30 scale-105"
                        : "border-border/50 bg-white/5 hover:border-primary/50 hover:bg-white/10"
                    }`}
                  >
                    {selectedVariant === v.id && (
                      <motion.div
                        layoutId="selectedVariant"
                        className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <img
                      src={v.image || "/placeholder.svg"}
                      alt={v.name}
                      className="relative z-10 w-full h-full object-contain"
                      loading="lazy"
                    />
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>

            {/* Product Details */}
            <motion.div variants={itemVariants} transition={{ duration: 0.6, ease: "easeOut" }} className="flex flex-col gap-8">
              {/* Badges */}
              <motion.div
                variants={containerVariants}
                transition={{ staggerChildren: 0.1 }}
                className="flex flex-wrap gap-3"
              >
                <motion.span
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold glass border border-primary/30 text-primary"
                >
                  <Sparkles className="w-4 h-4" />
                  Best Seller
                </motion.span>
                <motion.span
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold glass border border-accent/30 text-accent"
                >
                  🇮🇳 100% Desi
                </motion.span>
                <motion.span
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold glass border border-white/20 text-foreground"
                >
                  <Check className="w-4 h-4" />
                  Trusted by 50K+
                </motion.span>
              </motion.div>

              {/* Title */}
              <motion.div variants={itemVariants} className="space-y-4">
                <h1 className="text-6xl lg:text-7xl font-bold text-foreground leading-none tracking-tight">
                  <span className="gradient-text">Maska</span>
                  <br />
                  <span className="text-foreground">Peanut Butter</span>
                </h1>
                <p className="text-xl text-muted-foreground font-medium max-w-md">
                  Chatpata Masala • 100% Roasted • Zero Added Sugar
                </p>
              </motion.div>

              {/* Rating */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-6 py-4 border-b border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                      >
                        <Star className="w-6 h-6 fill-primary text-primary" />
                      </motion.div>
                    ))}
                  </div>
                  <span className="font-bold text-2xl text-foreground">4.9</span>
                </div>
                <span className="text-muted-foreground font-medium">2,847 reviews</span>
              </motion.div>

              {/* Pricing */}
              <motion.div variants={itemVariants} transition={{ duration: 0.6, ease: "easeOut" }} className="space-y-4">
                <div className="flex items-baseline gap-4">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                    className="text-6xl font-bold gradient-text"
                  >
                    ₹299
                  </motion.span>
                  <span className="text-2xl line-through text-muted-foreground/40">₹399</span>
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
                    className="inline-block px-4 py-2 bg-gradient-to-r from-secondary/20 to-accent/20 text-secondary font-bold rounded-full text-sm border border-secondary/30 glass"
                  >
                    25% OFF
                  </motion.span>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-sm text-muted-foreground flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-primary" />
                  Limited time offer • Only <span className="font-bold text-primary">{liveData.stockLeft}</span> left in stock
                </motion.p>
              </motion.div>

              {/* Variant Selector */}
              <motion.div variants={itemVariants} transition={{ duration: 0.6, ease: "easeOut" }} className="space-y-4 py-4">
                <label className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  Choose Variant
                </label>
                <div className="flex flex-wrap gap-3">
                  {variants.map((v) => (
                    <motion.button
                      key={v.id}
                      onClick={() => setSelectedVariant(v.id)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 border-2 overflow-hidden ${
                        selectedVariant === v.id
                          ? "bg-gradient-to-r from-primary to-secondary text-white border-primary shadow-lg shadow-primary/30"
                          : "glass border-border/50 text-foreground hover:border-primary/50 hover:bg-white/5"
                      }`}
                    >
                      {selectedVariant === v.id && (
                        <motion.div
                          layoutId="selectedButton"
                          className="absolute inset-0 bg-gradient-to-r from-primary to-secondary"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{v.name}</span>
                    </motion.button>
          ))}
        </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(255, 107, 53, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex-1 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] text-white font-bold py-5 px-8 rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-500 hover:bg-[position:100%_0%] text-lg relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <ShoppingCart className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Add to Cart</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  onClick={() => setLiked(!liked)}
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
                  whileTap={{ scale: 0.9 }}
                  className={`px-6 py-5 rounded-xl font-bold border-2 transition-all duration-300 ${
                    liked
                      ? "bg-red-500/20 border-red-500/50 text-red-500 shadow-lg shadow-red-500/20"
                      : "glass border-border/50 text-foreground hover:border-primary/50"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="px-6 py-5 rounded-xl font-bold glass border border-border/50 text-foreground hover:border-primary/50 transition-all duration-300"
                >
                  <Share2 className="w-5 h-5" />
                </motion.button>
              </motion.div>

              {/* Social Proof Banner */}
              <motion.div
                variants={itemVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="glass-dark border border-primary/30 p-4 rounded-xl"
              >
                <motion.p
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-primary font-bold flex items-center gap-2"
                >
                  <TrendingUp className="w-5 h-5" />
                  {liveData.purchases24h}+ orders in last 24 hours
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Description Section */}
      <SectionReveal>
        <div id="about" className="border-y border-border/20 py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-16"
            >
              <motion.div variants={itemVariants} transition={{ duration: 0.6, ease: "easeOut" }} className="space-y-6">
                <h2 className="text-5xl font-bold text-foreground">About Maska</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Experience the perfect blend of traditional Indian flavors with modern nutrition. Maska Peanut Butter
                  brings the warmth of desi masala to your breakfast table.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Sourced from premium Indian peanuts, roasted to perfection, and blended with our secret chatpata masala
                  recipe. No artificial preservatives, just pure, natural goodness.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} transition={{ duration: 0.6, ease: "easeOut" }} className="space-y-6">
                <h2 className="text-5xl font-bold text-foreground">Health Benefits</h2>
                <ul className="space-y-4">
                  {[
                    "High in protein (8g per serving)",
                    "Rich in antioxidants & healthy fats",
                    "Zero added sugar",
                    "Natural energy boost",
                    "Perfect for fitness & keto",
                    "Supports heart health",
                  ].map((benefit, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4 group"
                    >
                      <motion.span
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        className="text-primary font-bold text-xl mt-1 transition-transform"
                      >
                        ✓
                      </motion.span>
                      <span className="text-foreground text-lg group-hover:text-primary transition-colors">
                        {benefit}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </SectionReveal>

      {/* Ingredients */}
      <SectionReveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-foreground mb-16 text-center"
          >
            Ingredients & Nutrition
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Pure Ingredients",
                content: "100% Roasted Peanuts • Sea Salt • Chatpata Masala Blend (Turmeric, Cumin, Chili, Amchur)",
                footer: "No artificial preservatives, colors, or flavors. Naturally gluten-free.",
              },
              {
                title: "Per 100g",
                data: [
                  { label: "Energy", value: "588 kcal" },
                  { label: "Protein", value: "25g" },
                  { label: "Fat", value: "50g" },
                  { label: "Carbs", value: "16g" },
                ],
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-dark rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="font-bold text-3xl mb-6 text-foreground">{card.title}</h3>
                {card.content && (
                  <>
                    <p className="text-base text-muted-foreground leading-relaxed mb-6">{card.content}</p>
                    <p className="text-sm text-muted-foreground italic">{card.footer}</p>
                  </>
                )}
                {card.data && (
                  <div className="space-y-4">
                    {card.data.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex justify-between items-center pb-3 border-b border-border/30"
                      >
                        <span className="text-muted-foreground font-medium">{item.label}</span>
                        <span className="font-bold text-xl text-foreground">{item.value}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Reviews Section */}
      <SectionReveal>
        <div id="reviews" className="bg-gradient-to-b from-accent/5 via-background to-background border-y border-border/20 py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-6xl font-bold text-foreground mb-4">Loved by Millions</h2>
              <p className="text-xl text-muted-foreground">Authentic reviews from real customers across India</p>
            </motion.div>
            <MaskaShowcase />
          </div>
        </div>
      </SectionReveal>

      {/* Social Proof & Analytics Section */}
      <SectionReveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-foreground mb-16 text-center"
          >
            Trusted by India
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { label: "Currently Viewing", value: liveData.viewers, icon: Users, color: "primary" },
              { label: "Stock Remaining", value: liveData.stockLeft, icon: TrendingUp, color: "secondary" },
              { label: "Sold Last 24h", value: `${liveData.purchases24h}+`, icon: ShoppingCart, color: "accent" },
            ].map((metric, i) => {
              const Icon = metric.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="glass-dark rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-2">
                        {metric.label}
                      </p>
                      <p className={`text-6xl font-bold text-${metric.color}`}>{metric.value}</p>
                    </div>
                    <Icon className={`w-12 h-12 text-${metric.color} opacity-30`} />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Rating Distribution & City Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl p-8 border border-white/10"
            >
              <h3 className="font-bold text-2xl mb-8 text-foreground">Customer Ratings</h3>
              <div className="space-y-6">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <motion.div
                    key={rating}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: rating * 0.1 }}
                    className="flex items-center gap-6"
                  >
                    <div className="flex gap-1 w-20">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < rating ? "fill-primary text-primary" : "text-border/30"}`}
                        />
                      ))}
                    </div>
                    <div className="flex-1">
                      <div className="w-full bg-border/20 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${liveData.ratingDist[rating as keyof typeof liveData.ratingDist]}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: rating * 0.1 }}
                          className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                        />
                      </div>
                    </div>
                    <span className="font-bold text-foreground w-12 text-right">
                      {liveData.ratingDist[rating as keyof typeof liveData.ratingDist]}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl p-8 border border-white/10"
            >
              <h3 className="font-bold text-2xl mb-8 text-foreground flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" />
                Top Cities
              </h3>
              <div className="space-y-6">
                {liveData.cityStats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6"
                  >
                    <div className="flex-1">
                      <div className="flex justify-between mb-3">
                        <span className="font-semibold text-foreground">{stat.city}</span>
                        <span className="text-sm text-primary font-bold">{stat.purchases}</span>
                      </div>
                      <div className="w-full bg-border/20 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.percentage * 2.5}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                        />
                      </div>
                    </div>
                    <span className="font-bold text-primary w-8 text-right">{stat.percentage}%</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "⭐", text: "4.9★ Rating", sub: "2,847 Reviews" },
              { icon: "🚚", text: "Free Shipping", sub: "Orders above ₹500" },
              { icon: "✓", text: "100% Authentic", sub: "Direct from Maker" },
              { icon: "💚", text: "Money Back", sub: "Guarantee" },
            ].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass-dark rounded-xl p-6 text-center border border-white/10 hover:border-primary/30 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{badge.icon}</div>
                <p className="font-bold text-foreground">{badge.text}</p>
                <p className="text-xs text-muted-foreground mt-1">{badge.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* FAQ Section */}
      <SectionReveal>
        <div id="faq" className="border-y border-border/20 bg-gradient-to-b from-background to-accent/5 py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-bold text-foreground mb-16 text-center"
            >
              Frequently Asked Questions
            </motion.h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-dark rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <motion.button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
                  >
                    <h3 className="font-bold text-lg text-foreground text-left">{faq.q}</h3>
                    <motion.div
                      animate={{ rotate: expandedFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5 text-primary" />
                    </motion.div>
                  </motion.button>
                  <AnimatePresence>
                    {expandedFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 py-4 bg-white/5 border-t border-white/10">
                          <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Footer CTA */}
      <SectionReveal>
        <div className="relative overflow-hidden">
          <motion.div
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary"
            style={{ backgroundSize: "200% 100%" }}
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl font-bold mb-6 text-white"
            >
              Ready to Taste Maska?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90 mb-10 text-white/90"
            >
              Join 50,000+ Indians who've switched to healthier, tastier peanut butter
            </motion.p>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary font-bold py-5 px-12 rounded-xl hover:shadow-2xl transition-all duration-300 text-lg group flex items-center gap-3 mx-auto"
            >
              <span>Order Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </SectionReveal>
    </div>
  )
}

// Section Reveal Wrapper Component
function SectionReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
