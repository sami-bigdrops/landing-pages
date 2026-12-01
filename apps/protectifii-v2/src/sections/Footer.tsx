import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const footerLinks = [
    {
        name: 'Privacy Policy',
        link: '/privacy-policy'
    },
    {
        name: 'Terms of Use',
        link: '/terms-of-use'
    },
    {
        name: 'Do not sell my personal information',
        link: '/do-not-sell-my-personal-information'
    },
    {
        name: 'California Privacy Choices',
        link: '/california-privacy-choices'
    },
    {
        name: 'Cookies and Other Technology',
        link: '/cookies-and-other-technology'
    },
]

const Footer = () => {
  return (
    <footer className='w-full bg-white py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-8'>
          <div className='flex items-center mb-4'>
            <Link href="/" className="block">
              <Image
                src='/logo.svg'
                alt='Protectifii Logo'
                width={140}
                height={32}
                className='h-9 w-auto cursor-pointer'
                loading="lazy"
              />
            </Link>
          </div>
          <p className='text-sm text-gray-700 max-w-4xl leading-relaxed'>
            *Savings estimates are based on initial quotes from customers who requested insurance quotes through our website. Your actual savings may differ based on your state, personal circumstances, coverage choices, and insurance provider. Individual results are not guaranteed.
          </p>
        </div>

        <div className='text-center'>
          <div className='flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-700 mb-4'>
            {footerLinks.map((link) => (
              <Link href={link.link} className='hover:text-gray-900 underline transition-colors' key={link.name}>
                {link.name}
              </Link>
            ))}
          </div>
          <p className='text-sm text-gray-600'>
            Copyright &copy; 2026 Protectifii. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default React.memo(Footer)
