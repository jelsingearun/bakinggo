/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Star, Instagram, Clock, Heart, ChevronRight, Menu as MenuIcon, X } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-bakery-cream/80 backdrop-blur-md border-b border-bakery-olive/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-serif font-bold tracking-tight text-bakery-chocolate">
              Bread & Baking Co.
            </span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="text-sm uppercase tracking-widest hover:text-bakery-olive transition-colors">Home</a>
            <a href="#menu" className="text-sm uppercase tracking-widest hover:text-bakery-olive transition-colors">Menu</a>
            <a href="#about" className="text-sm uppercase tracking-widest hover:text-bakery-olive transition-colors">About</a>
            <a href="#reviews" className="text-sm uppercase tracking-widest hover:text-bakery-olive transition-colors">Reviews</a>
            <a 
              href="tel:08309089233" 
              className="bg-bakery-olive text-white px-6 py-2 rounded-full text-sm uppercase tracking-widest hover:bg-bakery-chocolate transition-all"
            >
              Order Now
            </a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-bakery-chocolate">
              {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bakery-cream border-b border-bakery-olive/10 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#home" onClick={() => setIsOpen(false)} className="block text-lg font-serif">Home</a>
          <a href="#menu" onClick={() => setIsOpen(false)} className="block text-lg font-serif">Menu</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-serif">About</a>
          <a href="#reviews" onClick={() => setIsOpen(false)} className="block text-lg font-serif">Reviews</a>
          <a href="tel:08309089233" className="block bg-bakery-olive text-white text-center py-3 rounded-full font-serif">Call to Order</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2000&auto=format&fit=crop" 
          alt="Delicious Cake" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bakery-cream/20 via-transparent to-bakery-cream"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-bakery-olive/30 text-bakery-olive text-xs uppercase tracking-[0.3em] mb-6">
            Premium Home Bakery
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-light leading-tight mb-8">
            Handcrafted with <br />
            <span className="italic font-normal">Love & Precision</span>
          </h1>
          <p className="text-lg md:text-xl text-bakery-chocolate/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Specializing in custom cakes, exotic ganache, and artisanal desserts for your most precious celebrations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu" 
              className="w-full sm:w-auto bg-bakery-chocolate text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-bakery-olive transition-all shadow-xl shadow-bakery-chocolate/10"
            >
              Explore Menu
            </a>
            <a 
              href="tel:08309089233" 
              className="w-full sm:w-auto border border-bakery-chocolate text-bakery-chocolate px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-bakery-chocolate hover:text-white transition-all"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-bakery-olive/50 hidden md:block"
      >
        <div className="w-[1px] h-12 bg-bakery-olive/30 mx-auto"></div>
      </motion.div>
    </section>
  );
};

const MenuSection = () => {
  const menuCategories = [
    {
      title: "Exotic Ganache Cakes",
      items: [
        { name: "Dark Chocolate Truffle", desc: "Rich, velvety dark chocolate ganache" },
        { name: "Milk Chocolate Truffle", desc: "Smooth and creamy milk chocolate" },
        { name: "White Chocolate Truffle", desc: "Elegant and sweet white chocolate" },
        { name: "Hazelnut Chocolate Truffle", desc: "Infused with roasted hazelnuts" },
        { name: "Ferrero Rocher Truffle", desc: "The ultimate chocolate hazelnut experience" }
      ]
    },
    {
      title: "Signature Brownies",
      items: [
        { name: "Choco-Chips Dark Chocolate", desc: "Fudgy brownie with premium dark chips", price: "From ₹250" },
        { name: "Walnut Brownie", desc: "Classic crunch with toasted walnuts", price: "From ₹250" },
        { name: "Hazelnut Brownie", desc: "Gourmet roasted hazelnut pieces", price: "From ₹250" },
        { name: "Nutella Brownie", desc: "Swirled with authentic Nutella", price: "From ₹250" }
      ]
    },
    {
      title: "Specialty Cakes",
      items: [
        { name: "Rasmalai Cake", desc: "Fusion delight with traditional flavors" },
        { name: "White Forest Cake", desc: "Light sponge with cherries and white chocolate" },
        { name: "Fruit Cake", desc: "Fresh seasonal fruits and light cream" },
        { name: "Engagement & Step Cakes", desc: "Grand designs for your big day" },
        { name: "Cake Smash Cakes", desc: "Perfectly sized for baby's first birthday" }
      ]
    }
  ];

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-bakery-rose mx-auto mb-6"></div>
          <p className="text-bakery-chocolate/60 max-w-xl mx-auto italic">
            "Best Home Made Desserts: Custom Cakes, Cupcakes, Brownies, Dry Cakes, and more."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {menuCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-serif border-b border-bakery-olive/10 pb-4 text-bakery-olive">
                {cat.title}
              </h3>
              <div className="space-y-6">
                {cat.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-medium group-hover:text-bakery-rose transition-colors">{item.name}</h4>
                      {item.price && <span className="text-sm font-mono text-bakery-olive/60">{item.price}</span>}
                    </div>
                    <p className="text-sm text-bakery-chocolate/50 font-light italic">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 bg-bakery-cream rounded-3xl border border-bakery-olive/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-bakery-olive rounded-full flex items-center justify-center text-white">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-bakery-olive/60 mb-1">Order via Phone</p>
              <p className="text-xl font-serif">083090 89233</p>
            </div>
          </div>
          <div className="h-px w-full md:w-px md:h-12 bg-bakery-olive/10"></div>
          <div className="text-center md:text-left">
            <p className="text-bakery-chocolate/70 italic">"She is so patient, listens to all our requirements and gives us the best output."</p>
          </div>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-bakery-olive hover:text-bakery-chocolate transition-colors"
          >
            <Instagram size={20} />
            <span className="text-sm uppercase tracking-widest">Follow us</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-bakery-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="rounded-t-[200px] rounded-b-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop" 
                alt="Baker at work" 
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-2 mb-4">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span className="text-sm font-bold ml-2">5.0</span>
              </div>
              <p className="text-sm italic text-bakery-chocolate/70">
                "I highly recommend them to anyone who loves quality home-baked cakes."
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-bakery-rose text-sm uppercase tracking-[0.3em]">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Bread & Baking Co. <br />
                <span className="italic">A Women-Owned Home Bakery</span>
              </h2>
            </div>
            
            <p className="text-lg text-bakery-chocolate/70 leading-relaxed font-light">
              Founded by a mother-daughter duo with a passion for authentic flavors, Bread & Baking Co. began in a small kitchen with a simple mission: to bring the warmth of home-baked goodness to our community. Every cake we bake tells a story of care, from the choice of premium cocoa to the hand-applied decorative details.
            </p>
            <p className="text-lg text-bakery-chocolate/70 leading-relaxed font-light mt-4">
              Whether it's a fudgy brownie for a quiet evening or a grand engagement cake for your biggest milestone, we put the same love and precision into every single order. Thank you for letting us be a part of your celebrations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-bakery-olive"><Clock size={20} /></div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Open Daily</h4>
                  <p className="text-sm text-bakery-chocolate/60">Closes at 10:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-bakery-olive"><MapPin size={20} /></div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Our Location</h4>
                  <p className="text-sm text-bakery-chocolate/60">Old Alwal, Secunderabad</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-bakery-olive"><Heart size={20} /></div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Custom Orders</h4>
                  <p className="text-sm text-bakery-chocolate/60">Tailored to your taste</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 text-bakery-olive"><Star size={20} /></div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Top Rated</h4>
                  <p className="text-sm text-bakery-chocolate/60">100+ 5-star reviews</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-bakery-olive font-medium group"
              >
                Get Directions <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: "Haritha G",
      text: "Highly recommended. The cake was so delicious. We ordered a rasmalai cake along with cupcakes. We completed it at a go. I’m definitely going to order again.",
      date: "a year ago"
    },
    {
      name: "Nidhish Rao",
      text: "The baking is amazing. She is so patient, listens to all our requirements and gives us the best output. Taste is too good. I’m going to be a regular customer.",
      date: "6 months ago"
    },
    {
      name: "Ramu Bandaru",
      text: "Cake we ordered for our daughter’s birthday was exquisite. Taste, softness, flavor - everything was perfect. Guests who usually do not prefer sugar liked it so much.",
      date: "a year ago"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-500 fill-yellow-500" size={20} />
            ))}
          </div>
          <h2 className="text-4xl font-serif mb-2">Loved by our Community</h2>
          <p className="text-bakery-chocolate/50">Based on 103 reviews on Google Maps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-bakery-cream rounded-3xl border border-bakery-olive/5 relative"
            >
              <div className="absolute -top-4 left-8 bg-bakery-rose text-white p-2 rounded-full">
                <Star size={16} fill="white" />
              </div>
              <p className="text-bakery-chocolate/80 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex justify-between items-center pt-4 border-t border-bakery-olive/10">
                <span className="font-serif font-bold">{review.name}</span>
                <span className="text-xs text-bakery-chocolate/40 uppercase tracking-widest">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-bakery-chocolate text-bakery-cream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h3 className="text-3xl font-serif">Bread & Baking Co.</h3>
            <p className="text-bakery-cream/60 max-w-md leading-relaxed">
              Crafting memories through artisanal baking. Specializing in custom cakes and premium desserts for every occasion in Secunderabad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-cream/20 flex items-center justify-center hover:bg-bakery-cream hover:text-bakery-chocolate transition-all">
                <Instagram size={18} />
              </a>
              <a href="tel:08309089233" className="w-10 h-10 rounded-full border border-bakery-cream/20 flex items-center justify-center hover:bg-bakery-cream hover:text-bakery-chocolate transition-all">
                <Phone size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-bakery-rose">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-bakery-rose transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-bakery-rose transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-bakery-rose transition-colors">About Us</a></li>
              <li><a href="#reviews" className="hover:text-bakery-rose transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-bakery-rose">Visit Us</h4>
            <ul className="space-y-4 text-sm text-bakery-cream/70">
              <li className="flex gap-2">
                <MapPin size={16} className="flex-shrink-0 text-bakery-rose" />
                <span>Flat no 502, RA HOMES, HMT officers colony, Old Alwal, Secunderabad</span>
              </li>
              <li className="flex gap-2">
                <Clock size={16} className="flex-shrink-0 text-bakery-rose" />
                <span>Open Daily: 6 AM - 10 PM</span>
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="flex-shrink-0 text-bakery-rose" />
                <span>083090 89233</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-bakery-cream/10 text-center text-xs text-bakery-cream/40 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Bread & Baking Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-bakery-rose selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
