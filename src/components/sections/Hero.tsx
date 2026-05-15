'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/data';
import Button from '@/components/ui/Button';
import { ShoppingCart, Download, ArrowRight, Server, Database, Cpu, Zap } from 'lucide-react';

export default function Hero() {
  // Floating icons for the basket
  const floatingIcons = [
    { icon: Server, delay: 0 },
    { icon: Database, delay: 0.2 },
    { icon: Cpu, delay: 0.4 },
    { icon: Zap, delay: 0.6 }
  ];

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[#FAFAF7]">
      {/* Background Pattern - Barcode texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-[2px] h-32 bg-[#2E7D32]" />
        <div className="absolute top-20 left-15 w-[1px] h-20 bg-[#2E7D32]" />
        <div className="absolute top-20 left-20 w-[3px] h-40 bg-[#2E7D32]" />
        <div className="absolute top-20 right-1/4 w-[2px] h-24 bg-[#2E7D32]" />
        <div className="absolute bottom-40 left-1/4 w-[1px] h-32 bg-[#2E7D32]" />
        <div className="absolute bottom-20 right-20 w-[2px] h-40 bg-[#2E7D32]" />
      </div>

      {/* Conveyor belt animation line */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-[#A5D66F] to-transparent opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Developer Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            {/* Availability Badge - Product freshness label */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#2E7D32]/10 text-[#2E7D32] rounded-full text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 bg-[#2E7D32] rounded-full animate-pulse" />
              {personalInfo.availability}
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1C1C1C] leading-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="text-[#2E7D32] relative">
                {personalInfo.name.split(' ')[0]}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute -bottom-2 left-0 right-0 h-3 bg-[#A5D66F]/30 -z-10"
                />
              </span>
            </motion.h1>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-2xl md:text-3xl text-[#6B7280] mb-6"
            >
              {personalInfo.title}
            </motion.h2>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-lg text-[#6B7280] mb-8 max-w-lg"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons - Styled like checkout buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              <Button href="#projects" variant="primary" size="lg">
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href={personalInfo.resumePath} variant="secondary" size="lg" icon={<Download className="w-5 h-5" />}>
                Get My Resume
              </Button>
            </motion.div>

            {/* Quick Stats - Like nutrition facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-10 flex flex-wrap gap-6"
            >
              
            </motion.div>
          </motion.div>

          {/* Right: Floating Shopping Basket */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Shopping Cart with Floating Icons */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 2, 0, -2, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              {/* Cart Background Glow */}
              <div className="absolute inset-0 bg-[#A5D66F]/20 rounded-full blur-3xl scale-150" />

              {/* The Cart */}
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-[#E5E7EB]">
                {/* Cart Header */}
                <div className="flex items-center gap-2 mb-6">
                  <ShoppingCart className="w-8 h-8 text-[#2E7D32]" />
                  <span className="text-lg font-bold text-[#1C1C1C]">My Tech Stack</span>
                </div>

                {/* Floating Tech Icons */}
                <div className="grid grid-cols-2 gap-4">
                  {floatingIcons.map((item, index) => (
                    <motion.div
                      key={index}
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut"
                      }}
                      className="bg-gradient-to-br from-[#2E7D32] to-[#A5D66F] rounded-xl p-4 flex items-center justify-center"
                    >
                      <item.icon className="w-8 h-8 text-white" />
                    </motion.div>
                  ))}
                </div>

                {/* Barcode */}
                <div className="mt-6 flex justify-center gap-[2px]">
                  {[1, 2, 3, 2, 4, 1, 2, 3, 2, 1, 4, 2, 3, 1, 2].map((width, i) => (
                    <div
                      key={i}
                      className="bg-[#1C1C1C]"
                      style={{ width: width * 2, height: 30 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}