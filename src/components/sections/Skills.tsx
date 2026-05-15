'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { skillCategories } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Search, Server, Database, Brain, Cloud, Wrench, Star, User} from 'lucide-react';

// Icon mapping for categories
const iconMap: Record<string, React.ReactNode> = {
  server: <Server className="w-6 h-6" />,
  database: <Database className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
  cloud: <Cloud className="w-6 h-6" />,
  wrench: <Wrench className="w-6 h-6" />,
  user: <User className="w-6 h-6" />
};

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Filter skills based on search
  const filteredCategories = skillCategories.map(category => ({
    ...category,
    skills: category.skills.filter(skill =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.skills.length > 0);

  // Render star rating
  const renderStars = (level: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3 h-3 ${star <= level ? 'fill-[#F6C445] text-[#F6C445]' : 'fill-[#E5E7EB] text-[#E5E7EB]'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <Section id="skills" title="Skills" subtitle="Browse my technical expertise across different domains">
      {/* Search Bar - Inventory search style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 max-w-md mx-auto"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#E5E7EB] rounded-full text-[#1C1C1C] placeholder:text-[#9CA3AF] focus:border-[#2E7D32] focus:outline-none transition-colors shadow-sm"
          />
        </div>
      </motion.div>

      {/* Skills Aisle - Grid layout */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: categoryIndex * 0.1 }}
          >
            <Card className="h-full">
              {/* Aisle Header - Shelf label style */}
              <div className="p-6 border-b border-[#E5E7EB] bg-gradient-to-r from-[#FAFAF7] to-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#2E7D32] rounded-xl flex items-center justify-center text-white">
                    {iconMap[category.icon] || <Server className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1C1C1C]">{category.name}</h3>
                    <p className="text-sm text-[#6B7280]">{category.skills.length} products</p>
                  </div>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="p-4 grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setHoveredSkill(skill.name)}
                    onHoverEnd={() => setHoveredSkill(null)}
                    className={`p-3 bg-[#FAFAF7] rounded-xl border border-transparent transition-all cursor-pointer relative ${
                      hoveredSkill === skill.name
                        ? 'border-[#2E7D32] shadow-lg bg-white'
                        : 'hover:border-[#A5D66F]'
                    }`}
                  >
                    {/* Product card styling */}
                    <div className="text-center">
                      <span className="block text-sm font-semibold text-[#1C1C1C] mb-2">
                        {skill.name}
                      </span>
                      {renderStars(skill.level)}
                    </div>

                    {/* Hover spotlight effect */}
                    {hoveredSkill === skill.name && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-[#2E7D32]/5 to-transparent rounded-xl pointer-events-none"
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty state */}
      {filteredCategories.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-[#6B7280]">No skills found matching "{searchQuery}"</p>
        </motion.div>
      )}
    </Section>
  );
}