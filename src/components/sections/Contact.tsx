'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Mail, Phone, MapPin, Bell } from 'lucide-react';

// Inline SVG icons for GitHub and LinkedIn
const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function Contact() {
  // Social icons mapping
  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github': return <GitHubIcon className="w-5 h-5" />;
      case 'linkedin': return <LinkedInIcon className="w-5 h-5" />;
      default: return <Mail className="w-5 h-5" />;
    }
  };

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Location',
      value: personalInfo.location,
      href: null
    }
  ];

  return (
    <Section id="contact" title="Contact" subtitle="Let's connect and build something amazing">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 md:p-12">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                className="w-14 h-14 bg-[#F6C445] rounded-full flex items-center justify-center shadow-lg"
              >
                <Bell className="w-7 h-7 text-[#1C1C1C]" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold text-[#1C1C1C]">Get In Touch</h3>
                <p className="text-[#6B7280]">I'd love to hear about your project</p>
              </div>
            </div>

            <p className="text-[#6B7280] text-lg mb-8 leading-relaxed text-center">
              Whether you need a backend developer, AI integration, or a complete system overhaul,
              I'm here to help bring your vision to life. Feel free to reach out through any of
              the channels below or connect with me on social media.
            </p>

            {/* Contact Methods */}
            <div className="space-y-4 mb-8">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.href || '#'}
                  target={method.href && !method.href.startsWith('tel:') ? '_blank' : undefined}
                  rel={method.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-4 p-4 bg-[#FAFAF7] rounded-xl hover:bg-[#2E7D32]/5 transition-colors ${!method.href ? 'cursor-default' : ''}`}
                >
                  <div className="w-12 h-12 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center text-[#2E7D32]">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">{method.label}</p>
                    <p className="font-semibold text-[#1C1C1C]">{method.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-[#E5E7EB]">
              <p className="text-sm text-[#6B7280] mb-4 text-center">Connect with me</p>
              <div className="flex justify-center gap-4">
                {personalInfo.socialLinks
                  .filter(link => link.name.toLowerCase() !== 'leetcode')
                  .map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-[#1C1C1C] text-white rounded-full flex items-center justify-center hover:bg-[#2E7D32] transition-colors"
                    >
                      {getSocialIcon(link.name)}
                    </motion.a>
                  ))}
              </div>
            </div>

            {/* Barcode */}
            <div className="mt-8 flex justify-center">
              <div className="flex gap-[2px]">
                {[3, 1, 4, 2, 3, 1, 4, 2, 3, 1, 2, 4, 3, 1, 2, 3, 4, 1, 3, 2].map((width, i) => (
                  <div
                    key={i}
                    className="bg-[#1C1C1C]"
                    style={{ width: width * 2, height: 24 }}
                  />
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}