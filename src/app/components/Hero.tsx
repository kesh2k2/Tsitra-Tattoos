import Image from 'next/image';
import Link from 'next/link'; // Link import karanna

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      {/* Optimized Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero.png" 
          alt="Tsitra Tattoo Background"
          fill
          className="object-cover opacity-60"
          priority
        />
        {/* Subtle gradient overlay to make text even more readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        {/* Font: Jaini Purva */}
        <h1 className="font-jaini text-5xl md:text-7xl mb-4 tracking-wider uppercase">
          WELCOME TO TATTOO TSITRA
        </h1>

        {/* Font: Jacquard 24 */}
        <p className="font-jacquard text-4xl md:text-6xl mb-6 text-gray-200">
          Art That Lives On Skin
        </p>

        {/* Font: Italiana */}
        <p className="font-italiana text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 opacity-90">
          Professional tattooing with a focus on detail, hygiene, and original design. 
          Turn your ideas into timeless ink.
        </p>

        {/* Explore Designs Button: a tag ekak dala #gallery ekata point kala */}
        <Link 
          href="#gallery"
          className="font-italiana inline-block border-2 border-white px-10 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          Explore Designs
        </Link>
      </div>
    </section>
  );
}