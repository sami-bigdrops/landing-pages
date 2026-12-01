import React from 'react'

// Move testimonials data outside component to prevent recreation on each render
const testimonials = [
    {
        name: 'Alex M.',
        address: 'Austin, TX',
        testimonial: 'I was looking for a better auto insurance rate and wanted to compare my options. Protectifii made the process feel simple and straightforward.'
    },
    {
        name: 'Jordan T.',
        address: 'San Diego, CA',
        testimonial: 'I appreciated being able to explore different coverage options in one place instead of having to figure everything out on my own.'
    },
    {
        name: 'Taylor R.',
        address: 'Chicago, IL',
        testimonial: 'The experience was easy to follow, and I liked having the chance to look into my options without feeling pressured to make a decision.'
    }
]

const Testimonials = () => {
    return (
        <div className='w-full py-16 bg-[#F7F7F7]'>
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A8A] text-center mb-12'>
                    What Our Customers Say
                </h2>
                
                {/* Desktop Grid */}
                <div className='hidden lg:grid grid-cols-3 gap-8 w-full'>
                    {testimonials.map((testimonial, index) => (
                        <article key={index} className='bg-white rounded-lg p-6 shadow-sm border border-gray-200 flex flex-col justify-between'>
                            <blockquote className='text-gray-800 text-base leading-relaxed mb-6'>
                                &ldquo;{testimonial.testimonial}&rdquo;
                            </blockquote>
                            <footer className='text-sm mt-auto'>
                                <p className='font-semibold text-gray-900'>{testimonial.name}</p>
                                <p className='text-gray-600'>{testimonial.address}</p>
                            </footer>
                        </article>
                    ))}
                </div>

                {/* Mobile/Tablet Horizontal Scroll */}
                <div className='lg:hidden overflow-x-auto scrollbar-hide w-full'>
                    <div className='flex gap-6 pb-4' style={{ width: 'max-content' }}>
                        {testimonials.map((testimonial, index) => (
                            <article key={index} className='bg-white rounded-lg p-6 shadow-sm border border-gray-200 min-w-[300px] max-w-[350px] flex-shrink-0 flex flex-col justify-between'>
                                <blockquote className='text-gray-800 text-base leading-relaxed mb-6'>
                                    &ldquo;{testimonial.testimonial}&rdquo;
                                </blockquote>
                                <footer className='text-sm mt-auto'>
                                    <p className='font-semibold text-gray-900'>{testimonial.name}</p>
                                    <p className='text-gray-600'>{testimonial.address}</p>
                                </footer>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default React.memo(Testimonials)