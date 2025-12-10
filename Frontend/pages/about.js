import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar/>
      <main className="flex-1">
        <section className="relative min-h-screen">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100"></div>
          <div className="absolute inset-0" style={{ backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Krishna_playing_flute.jpg/800px-Krishna_playing_flute.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2, mixBlendMode: 'multiply' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          <div className="relative flex items-center justify-center min-h-screen py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl mx-auto"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="mb-8"
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 drop-shadow-lg">
                    About the Campaign
                  </h1>
                  <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-lg sm:text-xl text-gray-700 mb-12 leading-relaxed drop-shadow-md max-w-3xl mx-auto"
                >
                  In supporting the creation of a magnificent spiritual and cultural hub— Sri Radha Krishna Temple and centre for culture and education in Mangalore, Karnataka. This project, envisioned as the Grandest temple in Coastal Karnataka, will serve as a beacon of spiritual learning and community. Through this crowdfunding campaign, we aim to raise INR 22 Crores to complete Phase 1 of the construction.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="grid md:grid-cols-2 gap-8 text-left"
                >
                  <div className="space-y-8">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">👁</span>
                        The Vision
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        ISKCON (International Society for Krishna Consciousness), founded by A.C. Bhaktivedanta Swami Prabhupada, promotes spiritual growth and a life of unconditional love. This temple and cultural center will further fuels ISKCON's mission to educate and uplift people of all backgrounds through spiritual practices and cultural activities.
                      </p>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">🏛</span>
                        About the Temple
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        The Sri Radha Krishna Temple and Cultural center, strategically located on a hillock called Govardhana Hills, Benjanapadavu, will span 11 acres. The center will house the main Radha Krishna Temple, a multi purpose cultural theatre, value education classrooms, a Gaushala, guesthouses, a marriage hall, yoga center, wellness center cottages and much more. It will become a major spiritual and cultural destination for the region.
                      </p>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">💫</span>
                        The Impact
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        This center will be a hub for spiritual education and will provide an immersive cultural experience. It will feature traditional rituals, festivals, multimedia performances, and educational programs designed to deepen the connection to inner values. The temple will also provide nourishment through prasadam (sanctified food), creating a nurturing environment for visitors.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">🙏</span>
                        Your Contribution
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        Every contribution, no matter the size, will help bring this vision to life. Donations are eligible for tax benefits under Section 80G of the Income Tax Act. We will recognise major donors on the Wall of Gratitude.
                      </p>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">💰</span>
                        How to Donate
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        Donations can be made online through the link. Donations via cheque can be made to ISKCON Mangalore and sent to PVS KalaKunja, Kodialbail, Mangalore-575003.
                      </p>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                      <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 text-white font-bold">❓</span>
                        FAQs
                      </h2>
                      <div className="space-y-2 text-gray-700">
                        <p><strong>How will I know how my funds are spent?</strong> After the funds are collected, updates will be provided on the campaign's progress.</p>
                        <p><strong>When will I receive my receipt?</strong> For online donations through the link, you will receive the Receipt immediately. For the donations made through cheque, you will receive the receipt after the realization of the cheque.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="mt-12"
                >
                  <p className="text-gray-700 text-lg leading-relaxed drop-shadow-md max-w-2xl mx-auto">
                    Join us in creating a temple that will serve as a beacon of spirituality and culture for millions. Together, we can make this dream a reality.
                  </p>
                  <div className="mt-8 bg-accent/90 backdrop-blur-sm rounded-2xl p-6 border border-accent/50 max-w-md mx-auto shadow-lg">
                    <p className="text-white text-xl font-bold text-center">
                      80G Tax exemption available for this seva
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  )
}
