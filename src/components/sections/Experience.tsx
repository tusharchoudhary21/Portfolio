'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Building2, MapPin, Calendar, Briefcase, Star } from 'lucide-react';

// ==========================================
// HOW TO EDIT EXPERIENCE:
// ==========================================
// 1. Go to src/data/experience.ts
// 2. Update the experiences array with your work history
// 3. Each entry will automatically appear as a receipt
// 4. Set "current: true" for your current position
// ==========================================

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional journey as a developer">
      {/* Conveyor Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2E7D32] via-[#A5D66F] to-[#F6C445] rounded-full" />

        {/* Experience entries */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 top-8 w-4 h-4 bg-[#2E7D32] rounded-full transform -translate-x-1/2 ring-4 ring-[#FAFAF7]" />

              {/* Receipt Card */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg overflow-hidden"
                >
                  {/* Receipt Header - Thermal paper style */}
                  <div className="bg-gradient-to-r from-[#1C1C1C] to-[#2D2D2D] px-6 py-4 text-white">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <div className="flex items-center gap-2 mt-1 text-[#A5D66F]">
                          <Building2 className="w-4 h-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      {exp.current && (
                        <span className="px-3 py-1 bg-[#2E7D32] text-white text-xs font-bold rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Receipt Body */}
                  <div className="p-6">
                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-[#6B7280]">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>

                    {/* Achievements - Like line items */}
                    <div className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-[#1C1C1C]">
                          <span className="text-[#2E7D32] mt-1">•</span>
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-dashed border-[#E5E7EB]">
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-2 py-1 bg-[#FAFAF7] text-[#6B7280] text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Receipt Footer - Barcode */}
                  <div className="px-6 pb-4 bg-[#FAFAF7]">
                    <div className="flex justify-center gap-[1px]">
                      {[3, 1, 4, 2, 3, 1, 4, 2, 3, 1, 2, 4, 3, 1, 2, 3, 4, 1, 3, 2].map((width, i) => (
                        <div
                          key={i}
                          className="bg-[#1C1C1C]"
                          style={{ width: width * 2, height: 20 }}
                        />
                      ))}
                    </div>
                    <p className="text-center text-[10px] text-[#9CA3AF] mt-1">
                      EXP-{exp.id} | {new Date().getFullYear()}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}