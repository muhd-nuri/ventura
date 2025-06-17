'use client'

import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Sparkles,
  BarChart3,
} from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  // Feature data
  const features = [
    {
      title: '100% Transparent',
      description: 'Complete financial transparency on all support.',
      icon: <CheckCircle2 className='h-5 w-5' />,
      color: 'from-yellow-500/20 to-yellow-500/5',
    },
    {
      title: 'Direct Impact',
      description: 'Your support directly helps those in need',
      icon: <Sparkles className='h-5 w-5' />,
      color: 'from-yellow-500/20 to-yellow-500/5',
    },
    {
      title: 'Global Reach',
      description: 'Supporting communities worldwide',
      icon: <Globe className='h-5 w-5' />,
      color: 'from-yellow-500/20 to-yellow-500/5',
    },
    {
      title: 'Sustainable Change',
      description: 'Creating lasting positive impact',
      icon: <BarChart3 className='h-5 w-5' />,
      color: 'from-yellow-500/20 to-yellow-500/5',
    },
  ]

  return (
    <div className='w-full bg-background'>
      <div>Video Background here</div>

      {/* Feature blocks with hover effects */}
      <div className='container mx-auto px-4  mb-12 relative z-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * idx }}
              className={`group relative bg-card backdrop-blur-sm rounded-xl overflow-hidden border border-border/40 p-6 shadow-sm
                           hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
            >
              {/* Gradient background that intensifies on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-30 
                               group-hover:opacity-50 transition-opacity duration-300`}
              ></div>

              {/* Icon with hover effect */}
              <div className='relative z-10 flex items-center gap-4 mb-3'>
                <div
                  className='flex items-center justify-center h-10 w-10 rounded-full bg-background/80 
                               text-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300'
                >
                  {feature.icon}
                </div>
                <h3 className='font-semibold text-foreground group-hover:text-foreground/90'>
                  {feature.title}
                </h3>
              </div>

              {/* Description with hover effect */}
              <p
                className='relative z-10 text-muted-foreground group-hover:text-foreground/70 
                            transition-colors duration-300 text-sm'
              >
                {feature.description}
              </p>

              {/* Hidden arrow that appears on hover */}
              <div
                className='absolute bottom-4 right-4 h-5 w-5 text-primary/0 
                              group-hover:text-primary transition-all duration-300 
                              translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100'
              >
                <ArrowRight className='h-5 w-5' />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
