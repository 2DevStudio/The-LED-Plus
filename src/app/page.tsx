import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-[#fcfcfc] min-h-screen font-sans selection:bg-[#a87b51] selection:text-white">
      {/* Hero Section */}
      <section className="relative w-full h-[100vh] min-h-[500px] md:min-h-[600px] bg-white overflow-hidden flex items-center pt-[100px] md:pt-[130px]">
        {/* Background Split */}
        <div className="absolute inset-0 z-0 flex">
           <div className="w-[10%] md:w-[35%] bg-white hidden sm:block"></div>
           <div className="w-full sm:w-[90%] md:w-[65%] relative overflow-hidden">
             {/* Fade on the left edge of the image to blend into the white background */}
             <div className="absolute inset-y-0 left-0 w-full sm:w-[600px] bg-gradient-to-t sm:bg-gradient-to-r from-white/90 sm:from-white via-white/70 sm:via-white/80 to-transparent sm:to-transparent z-10 pointer-events-none"></div>
             <img 
               src="/hero_banner.png" 
               alt="LED Lights" 
               className="w-full h-full object-cover opacity-100 mix-blend-normal" 
             />
           </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-16 relative z-20 flex items-end sm:items-center h-full font-[family-name:var(--font-playfair)] pb-16 sm:pb-12">
          <div className="w-full max-w-[850px] relative z-20">
            <h1 className="text-[3rem] sm:text-[4rem] lg:text-[5.5rem] text-[#1a1a1a] leading-[1.05] tracking-tight mb-6 sm:mb-8">
              BRING YOUR<br/>
              VISION <span className="text-[#b18c66]">TO LIGHT.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-[#2c3440] max-w-lg mb-8 sm:mb-10 font-bold leading-relaxed tracking-wide drop-shadow-sm sm:drop-shadow-none">
              Premium LED lighting and signage<br className="hidden sm:block"/>
              solutions for every space.<br className="hidden sm:block"/>
              Quality. Performance. Elegance.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                href="/collections" 
                className="group bg-[#1a1a1a] text-white px-8 py-4 text-sm font-bold tracking-[0.2em] hover:bg-[#b18c66] transition-all duration-300 flex items-center justify-center rounded-sm w-full sm:w-auto"
              >
                SHOP NOW 
                <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link 
                href="/catalogue" 
                className="text-[#1a1a1a] font-bold text-sm tracking-[0.2em] bg-white/80 px-8 py-4 rounded-sm border border-gray-200 hover:bg-white transition-all duration-300 backdrop-blur-md shadow-sm w-full sm:w-auto text-center"
              >
                VIEW CATALOGUE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-12 relative z-30 mt-8 mb-20 sm:mb-28 animate-fade-in-up animation-delay-700">
        <div className="bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] py-6 px-6 sm:py-8 sm:px-10 grid grid-cols-2 lg:flex lg:flex-wrap lg:justify-between items-center text-sm rounded-xl gap-y-8 lg:gap-y-0">
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto text-center sm:text-left group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
             <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#1a1a1a] group-hover:bg-[#a87b51] group-hover:text-white transition-colors duration-300 shadow-sm mx-auto sm:mx-0">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
             </div>
             <div>
               <div className="font-bold text-[#1a1a1a] text-xs tracking-wide mb-0.5">FAST USA SHIPPING</div>
               <div className="text-gray-500 text-[12px]">Quick & reliable delivery</div>
             </div>
          </div>
          <div className="w-px h-12 bg-gray-100 hidden lg:block"></div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto text-center sm:text-left group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
             <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#1a1a1a] group-hover:bg-[#a87b51] group-hover:text-white transition-colors duration-300 shadow-sm mx-auto sm:mx-0">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
             </div>
             <div>
               <div className="font-bold text-[#1a1a1a] text-xs tracking-wide mb-0.5">PREMIUM QUALITY</div>
               <div className="text-gray-500 text-[12px]">Top-tier products</div>
             </div>
          </div>
          <div className="w-px h-12 bg-gray-100 hidden lg:block"></div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto text-center sm:text-left group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
             <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#1a1a1a] group-hover:bg-[#a87b51] group-hover:text-white transition-colors duration-300 shadow-sm mx-auto sm:mx-0">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
             </div>
             <div>
               <div className="font-bold text-[#1a1a1a] text-xs tracking-wide mb-0.5">USA WAREHOUSE</div>
               <div className="text-gray-500 text-[12px]">Ready to ship</div>
             </div>
          </div>
          <div className="w-px h-12 bg-gray-100 hidden lg:block"></div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto text-center sm:text-left group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
             <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#1a1a1a] group-hover:bg-[#a87b51] group-hover:text-white transition-colors duration-300 shadow-sm mx-auto sm:mx-0">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
             </div>
             <div>
               <div className="font-bold text-[#1a1a1a] text-xs tracking-wide mb-0.5">EXPERT SUPPORT</div>
               <div className="text-gray-500 text-[12px]">Always here to help</div>
             </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-12 pb-20 sm:pb-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 animate-fade-in-up">
          <div className="mb-6 md:mb-0">
            <div className="text-[#a87b51] text-[10px] sm:text-[12px] font-black tracking-[0.25em] mb-3 uppercase flex items-center">
              <span className="w-6 h-0.5 bg-[#a87b51] mr-3 inline-block"></span>
              Explore Our Collection
            </div>
            <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] leading-[1.1] font-black text-[#1a1a1a]">LIGHTING FOR<br/>EVERY NEED</h2>
          </div>
          <Link 
            href="/collections" 
            className="group border border-[#1a1a1a] text-[#1a1a1a] px-6 sm:px-8 py-3.5 text-[10px] sm:text-xs font-bold tracking-[0.15em] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 flex items-center h-fit w-full sm:w-auto justify-center"
          >
            BROWSE ALL CATEGORIES 
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { name: "INDOOR LIGHTS", img: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=800", link: "/collections/indoor", desc: "Illuminate your interior spaces with elegance." },
            { name: "OUTDOOR LIGHTS", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800", link: "/collections/outdoor", desc: "Durable and bright exterior solutions." },
            { name: "STRIP LIGHTING", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800", link: "/collections/accessories", desc: "Versatile accent lighting for any setup." },
            { name: "CHANDELIERS", img: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=800", link: "/collections/chandeliers", desc: "Make a statement with luxurious fixtures." }
          ].map((cat, index) => (
            <Link 
              key={cat.name} 
              href={cat.link} 
              className={`group relative h-[350px] sm:h-[450px] overflow-hidden bg-black flex flex-col justify-end p-6 sm:p-8 rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 animate-fade-in-up`}
              style={{ animationDelay: `${index * 150 + 200}ms` }}
            >
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 ease-in-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:via-black/20 transition-all duration-500"></div>
              
              <div className="relative z-10 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-2">
                <h3 className="text-white text-xl font-bold tracking-wide mb-2">{cat.name}</h3>
                
                {/* On Hover Content */}
                <p className="text-gray-300 text-xs mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">
                  {cat.desc}
                </p>
                
                <div className="text-white text-[10px] flex items-center font-bold tracking-widest mt-4">
                  <span className="uppercase border-b border-white/30 pb-1 group-hover:border-white transition-colors duration-300">
                    Explore
                  </span>
                  <svg className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
