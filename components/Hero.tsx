
import React from 'react';

const Hero: React.FC = () => {
    const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative bg-brand-dark text-white h-[calc(100vh-80px)] min-h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://picsum.photos/seed/college/1920/1080')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
            
            <div className="relative z-10 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-shadow">
                    <span className="block">Welcome to</span>
                    <span className="block text-brand-gold mt-2">Aryan Institute of Engineering</span>
                </h1>
                <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                    Shaping the Future, One Engineer at a Time.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" onClick={handleScrollToContact} className="bg-brand-gold text-brand-blue font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105 shadow-lg">
                        Apply Now
                    </a>
                    <a href="#about" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-transparent border-2 border-brand-gold text-brand-gold font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-gold hover:text-brand-blue transition-colors shadow-lg">
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
