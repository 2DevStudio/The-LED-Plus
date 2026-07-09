import React from 'react';
import Link from 'next/link';

export default function PastProjectsPage() {
  const projects = [
    {
      id: 1,
      title: 'Luxury Hotel Lobby',
      location: 'New York, NY',
      img: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=1200',
      span: 'col-span-1 md:col-span-2 row-span-2'
    },
    {
      id: 2,
      title: 'Modern Office Space',
      location: 'San Francisco, CA',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200',
      span: 'col-span-1 row-span-1'
    },
    {
      id: 3,
      title: 'Commercial Facade',
      location: 'Chicago, IL',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
      span: 'col-span-1 row-span-1'
    },
    {
      id: 4,
      title: 'Fine Dining Restaurant',
      location: 'Miami, FL',
      img: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1200',
      span: 'col-span-1 row-span-2'
    },
    {
      id: 5,
      title: 'Retail Flagship',
      location: 'Los Angeles, CA',
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200',
      span: 'col-span-1 md:col-span-2 row-span-1'
    }
  ];

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-[104px]">
      {/* Header Banner */}
      <div className="bg-[#1a1a1a] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-0"></div>
        <img 
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000" 
          alt="Past Projects" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" 
        />
        <div className="max-w-[1400px] mx-auto px-6 sm:px-16 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-[family-name:var(--font-playfair)] tracking-tight mb-4">Past Projects</h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-[family-name:var(--font-montserrat)] tracking-wide">
            A curated gallery of our finest architectural and commercial lighting installations across the country.
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-16 py-12 sm:py-20 font-[family-name:var(--font-montserrat)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 auto-rows-[250px] sm:auto-rows-[300px]">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`group relative overflow-hidden rounded-[1.5rem] bg-gray-100 ${project.span} shadow-md hover:shadow-2xl transition-all duration-500`}
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-[#a87b51] text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                  {project.location}
                </div>
                <h3 className="text-white text-2xl font-[family-name:var(--font-playfair)] leading-snug">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 sm:mt-20 text-center px-4">
           <h3 className="text-2xl sm:text-3xl font-[family-name:var(--font-playfair)] text-[#1a1a1a] mb-6">Ready to start your project?</h3>
           <Link 
             href="/collections" 
             className="inline-flex items-center justify-center bg-[#a87b51] text-white px-8 sm:px-10 py-4 font-bold tracking-[0.15em] text-xs sm:text-sm uppercase rounded-sm hover:bg-[#1a1a1a] transition-colors duration-300 shadow-lg w-full sm:w-auto"
           >
             Shop Our Catalogue
             <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
             </svg>
           </Link>
        </div>
      </div>
    </div>
  );
}
