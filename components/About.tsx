
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-brand-blue">About Our Institute</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Fostering innovation and excellence since our inception.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-700 space-y-4 text-base leading-relaxed">
            <p>
              The Aryan Institute of Engineering is a premier institution dedicated to providing top-tier technical education and fostering a research-oriented environment. Our mission is to empower students with the knowledge, skills, and values needed to become leaders and innovators in the global engineering landscape.
            </p>
            <p>
              We believe in a holistic approach to education, combining rigorous academic curriculum with hands-on practical experience. Our state-of-the-art facilities, experienced faculty, and strong industry connections ensure that our graduates are well-prepared for the challenges of the professional world.
            </p>
            <h3 className="text-2xl font-bold text-brand-blue pt-4">Our Vision</h3>
            <p>
              To be a center of excellence in technical education and research, producing globally competent engineers who are socially responsible and equipped to drive technological advancements for the betterment of society.
            </p>
          </div>
          <div className="order-first md:order-last">
            <img src="https://picsum.photos/seed/about/600/450" alt="College Campus" className="rounded-lg shadow-2xl w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
