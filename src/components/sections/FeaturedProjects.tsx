'use client';

import { motion } from 'framer-motion';
import { featuredProjects } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Link, ExternalLink, Eye, Star } from 'lucide-react';

export default function FeaturedProjects() {
  return (
    <Section id="projects" title="Featured Picks" subtitle="Discover my best work and creative solutions">
      {/* Featured Products Shelf */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
          >
            <Card className="h-full group">
              {/* Project Image Placeholder - Product visual */}
              <div className="relative h-48 bg-gradient-to-br from-[#2E7D32]/10 to-[#A5D66F]/10 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2E7D32] to-[#A5D66F] rounded-full flex items-center justify-center">
                    <Star className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Featured badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#F6C445] text-[#1C1C1C] text-xs font-bold rounded-full shadow-lg">
                    Featured
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#2E7D32]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#2E7D32] rounded-full font-semibold">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-2 group-hover:text-[#2E7D32] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#6B7280] text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack - Product tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-[#2E7D32]/10 text-[#2E7D32] text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-1 bg-[#A5D66F]/20 text-[#2E7D32] text-xs font-medium rounded-full">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#1C1C1C] text-white rounded-full text-sm font-semibold hover:bg-[#2E7D32] transition-colors"
                  >
                    <Link className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-[#2E7D32] text-[#2E7D32] rounded-full text-sm font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </div>
              </div>

              {/* Barcode footer */}
              <div className="px-6 pb-4 flex justify-center">
                <div className="flex gap-[1px]">
                  {[2, 1, 3, 2, 1, 4, 3, 2, 1, 3, 2, 4, 1, 3, 2].map((width, i) => (
                    <div
                      key={i}
                      className="bg-[#1C1C1C]"
                      style={{ width: width * 2, height: 16 }}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* View All Button - Checkout style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Button variant="outline" size="lg">
          View All Products
        </Button>
      </motion.div>
    </Section>
  );
}