import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import { listFundraisers, listDonationsForFundraiser, getFundraiserByToken } from '../lib/store'
import { useEffect, useState } from 'react'
import QRCode from 'react-qr-code'
import { motion } from 'framer-motion'

export default function Dashboard(){
  const [mine, setMine] = useState(null)
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const token = localStorage.getItem('ref_token')
        if (!token) {
          setLoading(false)
          return
        }

        const fr = await getFundraiserByToken(token)
        setMine(fr)
        
        if (fr) {
          const donationData = await listDonationsForFundraiser(fr.slug)
          setDonations(donationData.donations || [])
        }
      } catch (error) {
        console.error('Error loading dashboard:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadDashboard()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar/>
        <main className="max-w-4xl mx-auto p-6 flex-1">
          <div className="card p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-zinc-600">Loading dashboard...</p>
          </div>
        </main>
        <Footer/>
      </div>
    )
  }

  if (!mine) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar/>
        <main className="max-w-4xl mx-auto p-6 flex-1">
          <div className="card p-6 text-center">
            <h2 className="text-2xl font-semibold">Your Fundraiser Dashboard</h2>
            <p className="text-zinc-600 mt-2">No fundraiser found on this device. Create one from <a href="/become-fundraiser" className="text-primary underline">Become a Fundraiser</a>.</p>
          </div>
        </main>
        <Footer/>
      </div>
    )
  }

  const shareLink = typeof window !== 'undefined' ? `${window.location.origin}/r/${mine.slug}` : ''

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar/>
      <main className="max-w-5xl mx-auto p-6 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <div className="md:col-span-2 card p-6">
            <div className="flex items-center gap-4">
              {mine.image && <img src={mine.image} className="w-16 h-16 rounded-xl object-cover border" alt={mine.name}/>}
              <div>
                <h2 className="text-2xl font-semibold">Welcome, {mine.name}</h2>
                <div className="mt-1 text-sm text-zinc-600">Goal: ₹{mine.goal.toLocaleString('en-IN')} • Raised: ₹{mine.raised.toLocaleString('en-IN')}</div>
                <div className="mt-1 text-sm text-zinc-600">Progress: {Math.round((mine.raised / mine.goal) * 100)}%</div>
              </div>
            </div>
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <table className="w-full text-sm">
                <thead><tr className="text-left text-zinc-600"><th className="py-2">Donor</th><th>Amount</th><th>Date</th></tr></thead>
                <tbody>
                  {donations.length===0 && <tr><td colSpan="3" className="py-4 text-center text-zinc-500">No donations yet.</td></tr>}
                  {donations.map((d, index)=> (
                    <motion.tr
                      key={d.id}
                      className="border-t"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
                    >
                      <td className="py-2">{d.name || 'Anonymous'}</td>
                      <td>₹{d.amount.toLocaleString('en-IN')}</td>
                      <td>{new Date(d.date).toLocaleString()}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
          <aside className="card p-6">
            <div className="text-sm text-zinc-600">Share your link</div>
            <div className="font-semibold break-all">{shareLink}</div>
            <div className="mt-3 bg-white p-3 rounded-xl border inline-block"><QRCode value={shareLink} size={144} /></div>
            <div className="mt-3 flex gap-3">
              <button className="px-4 py-2 border rounded-xl" onClick={()=>navigator.clipboard.writeText(shareLink)}>Copy Link</button>
              <a className="btn btn-primary" href={shareLink} target="_blank" rel="noreferrer">Open</a>
            </div>
          </aside>
        </motion.div>
      </main>
      <Footer/>
    </div>
  )
}
