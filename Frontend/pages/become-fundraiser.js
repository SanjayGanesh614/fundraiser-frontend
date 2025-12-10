import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { createFundraiser } from '../lib/store'
import { motion } from 'framer-motion'
import QRCode from 'react-qr-code'

const Schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  goal: z.coerce.number().min(1, 'Please set a fundraising goal (₹)').max(100000000, 'Goal too large')
})

export default function BecomeFundraiser(){
  const [created, setCreated] = useState(null)
  const [preview, setPreview] = useState(null)
  const form = useForm({ resolver: zodResolver(Schema), defaultValues: { name:'', email:'', phone:'', goal:'' } })

  const onFile = (file)=>{
    if(!file) return setPreview(null)
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (values) => {
    try {
      const fr = await createFundraiser({ ...values, image: preview })
      const base = typeof window !== 'undefined' ? window.location.origin : ''
      const link = `${base}/r/${fr.slug}`
      setCreated({ ...fr, short_link: link })
      try { localStorage.setItem('ref_token', fr.token) } catch {}
    } catch (error) {
      console.error('Error creating fundraiser:', error)
      alert(error.message || 'Failed to create fundraiser. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar/>
      <main className="max-w-3xl mx-auto px-6 py-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card p-6"
        >
          <h2 className="text-3xl lead">Become a Fundraiser</h2>
          <p className="text-zinc-600 mt-1">Upload your image, set your goal, and generate a shareable link.</p>
          {!created && (
            <motion.form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-6 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <label>Your full name</label>
                <input {...form.register('name')} placeholder="e.g., your name" />
                <p className="text-sm text-red-600 mt-1">{form.formState.errors.name?.message}</p>
              </motion.div>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div>
                  <label>Email (optional)</label>
                  <input {...form.register('email')} placeholder="you@example.com" />
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.email?.message}</p>
                </div>
                <div>
                  <label>Phone (optional)</label>
                  <input {...form.register('phone')} placeholder="98XXXXXXXX" />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <label>Your goal (₹)</label>
                <input type="number" {...form.register('goal')} placeholder="e.g., 25000" />
                <p className="text-sm text-red-600 mt-1">{form.formState.errors.goal?.message}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <label>Your image (square works best)</label>
                <input type="file" accept="image/*" onChange={e=>onFile(e.target.files?.[0])} />
                {preview && (
                  <motion.div
                    className="preview"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img src={preview} alt="Preview" className="w-16 h-16 rounded-xl object-cover border" />
                    <div className="text-sm text-zinc-600">This will appear on your Donate & Dashboard pages.</div>
                  </motion.div>
                )}
              </motion.div>
              <motion.div
                className="pt-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <motion.button
                  className="btn btn-primary"
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Generate My Link
                </motion.button>
              </motion.div>
            </motion.form>
          )}
          {created && (
            <motion.div
              className="mt-4 bg-cream p-5 rounded-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-semibold">Your Fundraiser Link is Ready! 🎉</h3>
              <div className="mt-2 text-sm">Share this link to start raising funds under your name:</div>
              <div className="mt-3 flex gap-3 items-center">
                <input readOnly value={created.short_link} className="w-full" />
                <button className="btn btn-primary" onClick={()=>navigator.clipboard.writeText(created.short_link)}>Copy</button>
              </div>
              <div className="mt-4 flex items-center gap-4">
                {created.image && <img src={created.image} className="w-16 h-16 rounded-xl object-cover border" alt="You"/>}
                <div className="text-sm">
                  <div><b>Name:</b> {created.name}</div>
                  <div><b>Goal:</b> ₹{created.goal.toLocaleString('en-IN')}</div>
                  <div><b>Raised so far:</b> ₹{created.raised.toLocaleString('en-IN')}</div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="text-sm text-zinc-600 mb-2">Scan QR Code to Share</div>
                <div className="inline-block bg-white p-3 rounded-xl border">
                  <QRCode value={created.short_link} size={120} />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>
      <Footer/>
    </div>
  )
}
