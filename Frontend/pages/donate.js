import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { getFundraiserByToken, createDonation, getFundraiserBySlug, createPaymentOrder, verifyPayment, generateDonationInvoice } from '../lib/store'
import { motion } from 'framer-motion'
import Script from 'next/script'

const Schema = z.object({
  amount: z.coerce.number().min(1, 'Please enter a donation amount'),
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  message: z.string().optional()
})

export default function Donate(){
  const router = useRouter()
  const { ref } = router.query
  const [fundraiser, setFundraiser] = useState(null)
  const [donated, setDonated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [paymentData, setPaymentData] = useState(null)
  const [donationId, setDonationId] = useState(null)
  const form = useForm({ resolver: zodResolver(Schema), defaultValues: { amount: '', name: '', email: '', phone: '', message: '' } })

  useEffect(() => {
    const loadFundraiser = async () => {
      if (ref) {
        try {
          // Try to get fundraiser by token first, then by slug if that fails
          let fr = await getFundraiserByToken(ref)
          if (!fr) {
            fr = await getFundraiserBySlug(ref)
          }
          setFundraiser(fr)
        } catch (error) {
          console.error('Error loading fundraiser:', error)
        }
      }
    }
    loadFundraiser()
  }, [ref])

  const onSubmit = async (values) => {
    if (!fundraiser) return
    
    setLoading(true)
    try {
      // Create payment order with Razorpay
      const orderData = await createPaymentOrder({
        ...values,
        fundraiserSlug: fundraiser.slug
      })
      
      setDonationId(orderData.donationId)
      
      // Initialize Razorpay payment
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: "INR",
        name: "Temple Fundraiser",
        description: `Donation to ${fundraiser.name}'s fundraiser`,
        order_id: orderData.orderId,
        handler: async function (response) {
          try {
            // Verify payment with backend
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              donationId: orderData.donationId
            })
            
            // Store payment data for invoice
            setPaymentData(response);
            
            setDonated(true)
            // Update fundraiser raised amount locally
            setFundraiser(prev => ({
              ...prev,
              raised: prev.raised + Number(values.amount)
            }))
          } catch (error) {
            console.error('Payment verification failed:', error)
            alert(error.message || 'Payment verification failed. Please contact support.')
          } finally {
            setLoading(false)
          }
        },
        prefill: {
          name: values.name,
          email: values.email,
          contact: values.phone
        },
        notes: {
          fundraiserSlug: fundraiser.slug,
          donationId: orderData.donationId
        },
        theme: {
          color: "#F37254"
        }
      }
      
      const razorpay = new window.Razorpay(options)
      razorpay.open()
      
    } catch (error) {
      console.error('Error creating payment order:', error)
      alert(error.message || 'Failed to process donation. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <NavBar/>
      <main className="max-w-3xl mx-auto px-6 py-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card p-6"
        >
          {!ref && (
            <div>
              <h2 className="text-3xl lead">Donate to the Temple Fundraiser</h2>
              <p className="text-zinc-600 mt-1">Support the Sri Radha Krishna Temple and Cultural Center.</p>
              <p className="mt-4">Please use a personalized link to donate to a specific fundraiser.</p>
            </div>
          )}
          {ref && !fundraiser && (
            <div>
              <h2 className="text-3xl lead">Fundraiser Not Found</h2>
              <p className="text-zinc-600 mt-1">The fundraiser link is invalid or expired.</p>
            </div>
          )}
          {fundraiser && !donated && (
            <>
              <h2 className="text-3xl lead">Donate to {fundraiser.name}'s Fundraiser</h2>
              <p className="text-zinc-600 mt-1">Help reach the goal of ₹{fundraiser.goal.toLocaleString('en-IN')}.</p>
              <div className="mt-4 flex items-center gap-4">
                {fundraiser.image && <img src={fundraiser.image} className="w-16 h-16 rounded-xl object-cover border" alt={fundraiser.name}/>}
                <div className="text-sm">
                  <div><b>Name:</b> {fundraiser.name}</div>
                  <div><b>Goal:</b> ₹{fundraiser.goal.toLocaleString('en-IN')}</div>
                  <div><b>Raised so far:</b> ₹{fundraiser.raised.toLocaleString('en-IN')}</div>
                  <div><b>Progress:</b> {Math.round((fundraiser.raised / fundraiser.goal) * 100)}%</div>
                </div>
              </div>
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
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <label>Email</label>
                  <input {...form.register('email')} placeholder="you@example.com" />
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.email?.message}</p>
                </motion.div>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div>
                    <label>Phone (optional)</label>
                    <input {...form.register('phone')} placeholder="98XXXXXXXX" />
                  </div>
                  <div>
                    <label>Donation amount (₹)</label>
                    <input type="number" {...form.register('amount')} placeholder="e.g., 500" />
                    <p className="text-sm text-red-600 mt-1">{form.formState.errors.amount?.message}</p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <label>Message (optional)</label>
                  <textarea {...form.register('message')} placeholder="Your message of support..." rows={3} />
                </motion.div>
                <motion.div
                  className="pt-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <motion.button
                    className="btn btn-primary"
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.05 }}
                    whileTap={{ scale: loading ? 1 : 0.95 }}
                  >
                    {loading ? 'Processing...' : 'Donate Now'}
                  </motion.button>
                </motion.div>
              </motion.form>
            </>
          )}
          {donated && fundraiser && (
            <motion.div
              className="mt-4 bg-cream p-5 rounded-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-semibold">Thank You for Your Donation! 🙏</h3>
              <p className="mt-2">Your contribution to {fundraiser.name}'s fundraiser has been recorded.</p>
              <div className="mt-4 text-sm">
                <div><b>Updated Raised Amount:</b> ₹{(fundraiser.raised + Number(form.getValues('amount'))).toLocaleString('en-IN')}</div>
              </div>
              <button 
                onClick={() => generateDonationInvoice({
                  name: form.getValues('name'),
                  email: form.getValues('email'),
                  phone: form.getValues('phone'),
                  amount: Number(form.getValues('amount')),
                  message: form.getValues('message'),
                  fundraiserName: fundraiser.name,
                  razorpayPaymentId: paymentData?.razorpay_payment_id || `INV-${Date.now()}`
                })}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Receipt
              </button>
            </motion.div>
          )}
        </motion.div>
      </main>
      <Footer/>
    </div>
  )
}
