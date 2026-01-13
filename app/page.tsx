'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';

const BottleViewer = dynamic(() => import('@/components/BottleViewer'), {
  ssr: false,
  loading: () => <div className="w-full h-[350px] lg:h-[600px] bg-gray-900/10 rounded-2xl animate-pulse backdrop-blur-sm border border-foreground/10" />
});

export default function Home() {
  return (
    <div className="space-y-12 pb-8 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-8 lg:pt-16 pb-10">
        {/* Abstract Background - Adjusted for themes */}
        <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-cyan-500/10 dark:bg-cyan-600/10 rounded-full blur-[80px] lg:blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-[60px] lg:blur-[100px] -z-10" />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-1 text-center lg:text-left" // Explicit order-1 ensures it is first
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              The New Standard in Plastic Hydration
            </div>
            
            <h1 className="text-4xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
              Hydration Reimagined. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-600 animate-gradient">
                Designed by You.
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Durable, lightweight, and 100% customizable. Our premium reusable plastic bottles 
              are built for your active lifestyle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center lg:justify-start">
              <Link href="/customizer/new">
                <Button size="lg" className="h-12 lg:h-14 px-8 text-base lg:text-lg bg-foreground text-background hover:bg-foreground/90 rounded-xl shadow-lg shadow-cyan-500/20 group">
                  Start Designing
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link href="/products">
                <Button size="lg" variant="outline" className="h-12 lg:h-14 px-8 text-base lg:text-lg border-foreground/10 hover:bg-foreground/5 rounded-xl">
                  Explore Models
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500 dark:text-green-400" />
                <span>BPA-Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                <span>Fast Shipping</span>
              </div>
            </div>
          </motion.div>

          {/* 3D Viewer Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[350px] lg:h-[600px] w-full order-2" // Explicit order-2 ensures it is second
          >
            <div className="relative h-full w-full">
              {/* Removed visible border from container to fix 'line' complaint */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-3xl blur-2xl transform scale-90 opacity-40" />
              <div className="relative h-full flex items-center justify-center">
                <BottleViewer />
                
                {/* Floating Badge - Simplified */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-md p-3 rounded-lg shadow-sm border border-foreground/5"
                >
                  <p className="text-xs font-bold text-foreground">Tritan™ 750ml</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works Section - Reduced Padding */}
      <section className="py-10 border-y border-foreground/5 bg-foreground/5">
        <div className="container mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold mb-2 text-foreground">Create in 3 Steps</h2>
            <p className="text-sm text-muted-foreground">From imagination to reality.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 px-4">
            {[
              {
                step: "01",
                title: "Choose",
                desc: "Select your premium bottle.",
                icon: "🧴"
              },
              {
                step: "02",
                title: "Design",
                desc: "Upload art or generate AI patterns.",
                icon: "🎨"
              },
              {
                step: "03",
                title: "Deliver",
                desc: "Fast UV printing and shipping.",
                icon: "📦"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group p-4 rounded-xl hover:bg-background/50 transition-colors"
              >
                <div className="w-16 h-16 mx-auto bg-background rounded-full flex items-center justify-center text-2xl mb-4 shadow-sm group-hover:scale-110 transition-transform relative z-10">
                  {item.icon}
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-background">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-1 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Spotlight - Reduced Padding and Size */}
      <section className="grid md:grid-cols-2 gap-8 items-center px-4 py-8">
        <div className="order-2 md:order-1 relative h-[250px] lg:h-[400px] rounded-2xl overflow-hidden">
           <div className="absolute inset-0 bg-background/50 backdrop-blur border border-foreground/5 flex items-center justify-center">
             <span className="text-muted-foreground">[Lifestyle Shot]</span>
           </div>
        </div>
        <div className="order-1 md:order-2 space-y-4 text-center md:text-left">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Why Tritan™ Plastic?</h2>
          <p className="text-base text-muted-foreground">
            Shatterproof. Featherlight. Crystal Clear.
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Safe", desc: "100% BPA Free" },
              { title: "Durable", desc: "Impact Resistant" },
              { title: "Clear", desc: "Glass-like look" },
              { title: "Eco", desc: "Recyclable" }
            ].map((feature, i) => (
              <div key={i} className="p-3 rounded-lg bg-foreground/5 text-left">
                <h4 className="font-bold text-sm text-foreground">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
