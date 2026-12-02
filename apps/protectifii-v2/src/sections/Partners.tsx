import React from 'react'
import Image from 'next/image'

const partner = [
    {
        name: 'Nationwide',
        image: '/nationwide.svg',
        className: 'w-40 h-40 object-contain',
        width: 160,
        height: 160,
    },
    {
        name: 'Allstate',
        image: '/partner-2.svg',
        className: 'w-40 h-40 object-contain',
        width: 160,
        height: 160,
    },
    {
        name: 'Liberty Mutual Insurance',
        image: '/partner-3.svg',
        className: 'w-40 h-40 object-contain',
        width: 160,
        height: 160,
    },
    {
        name: 'USAA',
        image: '/USAA-logo.png',
        className: 'h-10 w-auto max-w-[160px] object-contain',
        width: 160,
        height: 40,
    },
    {
        name: 'Root Insurance',
        image: '/partner-5.svg',
        className: 'w-40 h-40 object-contain',
        width: 160,
        height: 160,
    },
    {
        name: 'The General',
        image: '/partner-6.svg',
        className: 'w-40 h-40 object-contain',
        width: 160,
        height: 160,
    }
]

const Partners = () => {
  return (
    <div className='w-full py-0 pt-40 md:pt-20 pb-16 lg:pb-0 lg:pt-0 lg:py-16 min-h-content flex flex-col relative'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <h2 className='text-lg font-base text-center'>We Partner With Top Providers</h2>
        </div>
        <div className='w-full max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6'>
            {partner.map((partner) => (
                <div key={partner.name} className='flex flex-col items-center justify-center'>
                    <Image 
                        src={partner.image} 
                        alt={partner.name} 
                        width={partner.width} 
                        height={partner.height} 
                        className={partner.className}
                        loading="lazy"
                    />
                </div>
            ))}
        </div>
    </div>
  )
}

export default React.memo(Partners)
