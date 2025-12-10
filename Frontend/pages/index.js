import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home(){
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar/>
      <main className="flex-1">
        <section className="relative">
          <div className="absolute inset-0" style={{ backgroundImage: 'url(https://i.pinimg.com/736x/e8/b5/10/e8b510cdd4c9967aff07fc0607315d61.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute inset-0 bg-cream/70" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl lead text-primary font-bold leading-tight"
            >
              Sri Radha Krishna Temple and Cultural Centre
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl sm:text-2xl md:text-3xl text-primary mt-2 font-semibold"
            >
              Mandir Nirmana Seva
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-zinc-700 mt-6 max-w-4xl mx-auto leading-relaxed"
            >
              Join hands to support our <b>Temple Renovation</b> and <b>Community Kitchen</b>. Become a fundraiser today.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-8 sm:mt-10 flex gap-4 justify-center flex-wrap"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link className="btn btn-primary text-sm sm:text-base px-6 py-3" href="/become-fundraiser">Become a Fundraiser</Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  )
}
