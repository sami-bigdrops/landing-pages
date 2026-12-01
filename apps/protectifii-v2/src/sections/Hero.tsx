'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { track } from '@vercel/analytics/react'

const Hero = () => {
  const [zipCode, setZipCode] = useState('')
  const [cityName, setCityName] = useState('')
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [state, setState] = useState('')

  // Function to fetch user location using server-side IP detection (same as LeadProsper)
  const fetchUserLocation = useCallback(async () => {
    try {
      setIsLoadingLocation(true)
      // Use our API route that uses the same IP detection method as LeadProsper
      const response = await fetch('/api/get-location', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      
      if (data.city && data.zipCode) {
        setCityName(data.city)
        setZipCode(data.zipCode)
        setState(data.state)
      } else {
        // Keep empty if location not available
        setCityName('')
        setZipCode('')
        setState('')
      }
    } catch {
      // Keep empty on error
      setCityName('')
      setZipCode('')
      setState('')
    } finally {
      setIsLoadingLocation(false)
    }
  }, [])

  // Fetch location after initial render to avoid blocking FCP
  useEffect(() => {
    // Use requestIdleCallback for better performance, fallback to setTimeout
    const scheduleLocationFetch = () => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => fetchUserLocation(), { timeout: 2000 })
      } else {
        setTimeout(() => fetchUserLocation(), 100)
      }
    }
    
    scheduleLocationFetch()
  }, [fetchUserLocation])

  // Function to get cookie value
  const getCookie = (name: string): string | null => {
    if (typeof document === 'undefined') return null
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null
    return null
  }

  // Function to handle redirect
  const handleContinue = () => {
    // Validate ZIP code is exactly 5 digits
    if (!/^\d{5}$/.test(zipCode)) {
      alert('Please enter a valid 5-digit ZIP code')
      return
    }

    const urlParams = new URLSearchParams(window.location.search)
    const utmSource =
      getCookie('subid1') ||
      getCookie('utm_source') ||
      urlParams.get('sid') ||
      urlParams.get('utm_source') ||
      ''
    const utmId =
      getCookie('subid2') ||
      getCookie('utm_id') ||
      urlParams.get('pcid') ||
      urlParams.get('tid') ||
      urlParams.get('uid') ||
      urlParams.get('utm_id') ||
      ''
    const utmS1 =
      getCookie('subid3') ||
      getCookie('utm_s1') ||
      urlParams.get('sub1') ||
      urlParams.get('utm_s1') ||
      ''

    const baseUrl = 'https://autoquotes.protectifii.com'
    const params = new URLSearchParams()
    params.set('pcid', utmId)
    params.set('source', utmSource)
    params.set('sub1', utmS1)
    params.set('zip', zipCode)

    const redirectUrl = `${baseUrl}/?${params.toString()}`

    track('zip_submission', { state, zip_code: zipCode })

    window.location.href = redirectUrl
  }

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleContinue()
    }
  }

  return (
    <div className='w-full min-h-content sm:min-h-[800px] xl:min-h-[400px] bg-gradient-to-b from-[#8EC4F6] to-[#FFF] flex flex-col relative pb-20 lg:py-20'>
      {/* Background Illustration */}
        <div className='w-full absolute right-0 top-[85%] xl:top-1/2 md:top-1/2 transform lg:-translate-y-1/2 z-0 max-w-3xl mx-auto'>
        <Image
          width={1000}
          height={1000}
          src='/landing-illustration.svg'
          alt='Modern city skyline with eco-friendly buildings'
          className='w-full h-auto max-h-[1000px] sm:max-h-[400px] lg:max-h-[700px] xl:max-h-[700px] object-contain'
          priority
          quality={90}
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

        {/* Main Content Section */}
        <div className='w-full flex-1 flex items-start justify-center lg:justify-start px-8 sm:px-24 lg:px-32 xl:py-12 py-8 relative z-10'>
        <div className='w-full'>
          {/* Content */}
          <div className='max-w-2xl space-y-8 mx-auto lg:mx-0 py-0 lg:py-16'>
            <h1 className='text-[32px] font-[800] text-[#12266D] leading-tight text-center lg:text-left max-w-[360px] lg:max-w-none mx-auto lg:mx-0'>
              Let&apos;s drop your rate{cityName ? ` in ${cityName}` : ''} today!
            </h1>
            
            <div className='bg-[#12266D] rounded-xl p-6 sm:p-8 max-w-2xl mx-auto lg:mx-0 shadow-2xl'>
              <p className='text-white font-[800] text-[18px] mb-6'>
                What is your ZIP Code?
              </p>
              
              {/* Mobile: Stacked layout */}
              <div className='block sm:hidden space-y-4'>
                <input
                  type='text'
                  placeholder={isLoadingLocation ? 'Detecting your location...' : 'Zip Code e.g. 11102'}
                  value={zipCode}
                  onChange={(e) => {
                    const value = e.target.value
                    // Only allow digits and limit to 5 characters
                    if (/^\d{0,5}$/.test(value)) {
                      setZipCode(value)
                    }
                  }}
                  onKeyPress={handleKeyPress}
                  disabled={isLoadingLocation}
                  className={`w-full px-4 py-4 text-gray-900 text-[18px] font-[600] rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 h-14 ${
                    isLoadingLocation ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                />
                <button 
                  onClick={handleContinue}
                  disabled={isLoadingLocation || !/^\d{5}$/.test(zipCode)}
                  className={`w-full px-4 py-4 rounded-lg font-[600] transition-all duration-200 flex items-center justify-center gap-2 text-[18px] h-14 text-white ${
                    isLoadingLocation || !/^\d{5}$/.test(zipCode)
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-[#F7782B] hover:bg-[#e06c27]'
                  }`}
                >
                  {isLoadingLocation ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin text-white font-[800]"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      Continue <ArrowRight className='w-4 h-4 text-white font-[600]' />
                    </>
                  )}
                </button>
              </div>

              {/* Tablet and Desktop: Button inside input */}
              <div className='hidden sm:block relative'>
                <input
                  type='text'
                  placeholder={isLoadingLocation ? 'Detecting your location...' : 'Zip Code e.g. 11102'}
                  value={zipCode}
                  onChange={(e) => {
                    const value = e.target.value
                    // Only allow digits and limit to 5 characters
                    if (/^\d{0,5}$/.test(value)) {
                      setZipCode(value)
                    }
                  }}
                  onKeyPress={handleKeyPress}
                  disabled={isLoadingLocation}
                  className={`w-full px-4 py-4 pr-32 text-gray-900 text-[18px] font-[600] rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 h-18 ${
                    isLoadingLocation ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                />
                <button 
                  onClick={handleContinue}
                  disabled={isLoadingLocation || !/^\d{5}$/.test(zipCode)}
                  className={`absolute right-0 top-0 px-14 py-2 rounded-r-lg font-[600] transition-all duration-200 flex items-center gap-2 text-[18px] h-18 text-white ${
                    isLoadingLocation || !/^\d{5}$/.test(zipCode)
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-[#F7782B] hover:bg-[#e06c27]'
                  }`}
                >
                  {isLoadingLocation ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin text-white font-[800]"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      Continue <ArrowRight className='w-4 h-4 text-white font-[600]' />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero