'use client';

import { motion } from 'framer-motion';
import { personalInfo, experiences } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Award, MapPin, Code, Lightbulb, Rocket, Users } from 'lucide-react';

export default function About() {
  // Calculate stats from resume data
  const totalYears = experiences.reduce((acc, exp) => {
    if (exp.current) {
      const start = new Date(exp.duration.split(' - ')[0]);
      const now = new Date();
      return acc + (now.getFullYear() - start.getFullYear());
    }
    return acc;
  }, 0);

  const nutritionFacts = [
    { label: 'Experience', value: `${totalYears}+ Years`, icon: Award },
    { label: 'Specialization', value: 'Software Development: Backend', icon: Code },
    { label: 'Backend Expertise', value: 'C#, .NET, Python, Django', icon: Rocket },
    { label: 'Problem Solving', value: 'High Priority', icon: Lightbulb },
    { label: 'AI Interest', value: 'Coding Agents, n8n workflows, RAG Systems', icon: Users }
  ];

  return (
    <Section id="about" title="About Me" subtitle="Get to know the developer behind the code">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Profile Card - Product packaging style */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="relative h-full p-8">
            {/* Best Seller Badge - Positioned on profile image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-0 right-0 z-10"
            >
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F6C445] text-[#1C1C1C] text-xs font-bold rounded-full shadow-lg">
                <Award className="w-3 h-3" />
                Best Seller
              </span>
            </motion.div>

            {/* Profile Image - Product visual */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              {/* Use actual profile image or fallback to initials */}
              {personalInfo.profileImage ? (
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#A5D66F]">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image fails
                      (e.target as HTMLImageElement).style.display = 'none';
                      const parent = (e.target as HTMLImageElement).parentElement;
                      if (parent) {
                        const fallback = document.createElement('div');
                        fallback.className = 'w-full h-full bg-gradient-to-br from-[#2E7D32] to-[#A5D66F] rounded-full flex items-center justify-center absolute inset-0';
                        fallback.innerHTML = '<span class="text-6xl font-bold text-white">TC</span>';
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2E7D32] to-[#A5D66F] rounded-full flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">TC</span>
                </div>
              )}
              {/* Product sticker overlay */}
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#FF6B4A] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">New</span>
              </div>
            </div>

            {/* Name & Title */}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-[#1C1C1C]">{personalInfo.name}</h3>
              <p className="text-[#2E7D32] font-medium">{personalInfo.title}</p>
            </div>

            {/* Bio */}
            <p className="text-[#6B7280] text-center leading-relaxed mb-6">
              {personalInfo.about}
            </p>

            {/* Made in India Label */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#2E7D32]/5 border border-[#2E7D32]/20 rounded-lg">
                <MapPin className="w-4 h-4 text-[#2E7D32]" />
                <span className="text-sm font-medium text-[#2E7D32]">{personalInfo.location}</span>
              </div>
            </div>

            {/* Barcode */}
            <div className="mt-6 flex justify-center gap-[2px]">
              {[3, 1, 4, 2, 3, 1, 4, 2, 3, 1, 2, 4, 3, 1, 2, 3].map((width, i) => (
                <div
                  key={i}
                  className="bg-[#1C1C1C]"
                  style={{ width: width * 2, height: 24 }}
                />
              ))}
            </div>
            <p className="text-center text-xs text-[#9CA3AF] mt-1">TC-2024-001</p>
          </Card>
        </motion.div>

        {/* Right: Nutrition Facts Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="h-full p-8 bg-gradient-to-br from-[#FAFAF7] to-white">
            {/* Nutrition Facts Header */}
            <div className="border-2 border-[#1C1C1C] p-4 bg-white rounded-xl mb-6">
              <h3 className="text-2xl font-bold text-[#1C1C1C] text-center border-b-4 border-[#1C1C1C] pb-2 mb-4">
                Nutrition Facts
              </h3>
              <p className="text-sm text-[#6B7280] text-center mb-4">
                Developer Profile
              </p>
              <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-bold text-[#1C1C1C]">Serving Size</span>
                <span className="text-sm text-[#6B7280]">1 Professional</span>
              </div>
            </div>

            {/* Facts List */}
            <div className="space-y-4">
              {nutritionFacts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#A5D66F]/50 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center">
                    <fact.icon className="w-5 h-5 text-[#2E7D32]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#6B7280]">{fact.label}</p>
                    <p className="font-semibold text-[#1C1C1C]">{fact.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Product Tags */}
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {['Backend Specialist', 'API Developer', 'AI Enthusiast', 'Problem Solver'].map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[#F6C445]/20 text-[#1C1C1C] text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}