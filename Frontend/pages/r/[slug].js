import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { getFundraiserBySlug } from '../../lib/store'

export default function Referral(){
  const router = useRouter()
  const { slug } = router.query
  
  useEffect(() => {
    if (!slug) return
    
    const loadFundraiser = async () => {
      try {
        const fr = await getFundraiserBySlug(slug)
        if (fr) {
          try {
            localStorage.setItem('ref_token', fr.token)
            document.cookie = `ref_token=${fr.token}; path=/; max-age=${60*60*24*30}`
          } catch {}
          router.replace(`/donate?ref=${encodeURIComponent(fr.token)}`)
        } else {
          router.replace('/donate')
        }
      } catch (error) {
        console.error('Error loading fundraiser:', error)
        router.replace('/donate')
      }
    }
    
    loadFundraiser()
  }, [slug, router])
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="mt-2 text-zinc-600">Loading fundraiser...</p>
      </div>
    </div>
  )
}
