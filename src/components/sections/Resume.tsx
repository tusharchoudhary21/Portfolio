'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/data';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Download, Printer, QrCode, FileText } from 'lucide-react';

export default function Resume() {
  return (
    <Section id="resume" title="Resume" subtitle="Take a copy before checkout">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 md:p-12 relative overflow-hidden">
            {/* Checkout Counter Design */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#2E7D32] via-[#A5D66F] to-[#F6C445]" />

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left: Preview Area */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Document Preview */}
                <div className="relative bg-gradient-to-br from-[#FAFAF7] to-white p-8 rounded-xl border-2 border-dashed border-[#E5E7EB] shadow-inner">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-8 h-8 text-[#2E7D32]" />
                    <div>
                      <p className="font-bold text-[#1C1C1C]">{personalInfo.name}</p>
                      <p className="text-sm text-[#6B7280]">Resume 2024</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-[#E5E7EB] rounded w-full" />
                    <div className="h-2 bg-[#E5E7EB] rounded w-5/6" />
                    <div className="h-2 bg-[#E5E7EB] rounded w-4/6" />
                    <div className="h-4 bg-[#2E7D32]/20 rounded w-full mt-4" />
                    <div className="h-2 bg-[#E5E7EB] rounded w-full" />
                    <div className="h-2 bg-[#E5E7EB] rounded w-3/4" />
                  </div>

                  {/* Print animation overlay */}
                  <motion.div
                    initial={{ y: '-100%' }}
                    whileInView={{ y: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-t from-white to-transparent pointer-events-none"
                  />
                </div>

                {/* QR Code placeholder */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white p-2 rounded-lg shadow-lg">
                  <QrCode className="w-full h-full text-[#1C1C1C]" />
                </div>
              </motion.div>

              {/* Right: Download Section */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center md:text-left"
              >
                <h3 className="text-3xl font-bold text-[#1C1C1C] mb-4">
                  Get Your Copy
                </h3>
                <p className="text-[#6B7280] mb-6">
                  Download my resume and let's start building something amazing together.
                  Available in PDF format.
                </p>

                {/* Download Buttons - Billing machine style */}
                <div className="space-y-6">
                  <a href={personalInfo.resumePath} download>
                    <Button variant="primary" size="lg" className="w-full" icon={<Download className="w-5 h-5" />}>
                      Download Resume
                    </Button>
                  </a>

                  <Button
                    variant="outline"
                    size="md"
                    className="w-full mt-6"
                    icon={<Printer className="w-5 h-5" />}
                    onClick={() => window.print()}
                  >
                    Print Resume
                  </Button>
                </div>

                {/* Additional info */}
                <div className="mt-6 p-4 bg-[#FAFAF7] rounded-lg">
                  <p className="text-sm text-[#6B7280]">
                    <span className="font-semibold text-[#2E7D32]">Tip:</span> Keep a copy for reference while we discuss your project!
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Barcode footer */}
            <div className="mt-8 flex justify-center">
              <div className="flex gap-[2px]">
                {[4, 2, 5, 1, 3, 4, 2, 5, 1, 3, 4, 2, 5, 1, 3, 4, 2, 5, 1, 3].map((width, i) => (
                  <div
                    key={i}
                    className="bg-[#1C1C1C]"
                    style={{ width: width * 2, height: 32 }}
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