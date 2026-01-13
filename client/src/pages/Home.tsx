import { motion } from "framer-motion";
import heroImage from "@assets/image_1768028124293.png";
import uncleImg from "@assets/Screenshot_2026-01-13_191538_1768312070316.png";
import chaiImg from "@assets/Screenshot_2026-01-13_191427_1768312070315.png";
import pauhaImg from "@assets/Screenshot_2026-01-13_191415_1768312070315.png";
import lassiImg from "@assets/stock_images/indian_lassi_in_a_tr_3f504b1f.jpg";
import muskabunImg from "@assets/stock_images/indian_muskabun,_but_e59a9c97.jpg";
import { Navigation } from "@/components/Navigation";
import { FloatingActions } from "@/components/FloatingActions";
import { ContactForm } from "@/components/ContactForm";
import { Phone, MapPin, Clock, Star, Coffee, Award, Users, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Navigation />
      <FloatingActions />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage}
            alt="Hariom Rajwadi Tea Stall Banner" 
            className="w-full h-full object-contain bg-[#f9b115]"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mt-64 md:mt-80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1"
              >
                Our Story
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-white hover:bg-white/90 text-primary rounded-full font-bold transition-all shadow-lg hover:-translate-y-1"
              >
                Franchise
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-semibold transition-all hover:-translate-y-1"
              >
                Contact Us
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features / Highlights */}
      <section className="py-16 bg-white relative z-10 -mt-20 mx-4 md:mx-12 lg:mx-24 rounded-2xl shadow-xl shadow-black/5 border border-border/50 grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {[
          { icon: Star, title: "Rajwadi Quality", desc: "Experience the royal taste in every sip" },
          { icon: Coffee, title: "Traditional Brew", desc: "Crafted with authentic spices and care" },
          { icon: Users, title: "Happy Customers", desc: "Join our community of tea lovers" }
        ].map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center p-4 group hover:bg-secondary/30 rounded-xl transition-colors duration-300"
          >
            <div className="w-14 h-14 mx-auto bg-secondary rounded-full flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
              <feature.icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2 font-display">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 md:py-32 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img 
                src={uncleImg} 
                alt="Hariom Rajwadi Founder" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold text-white">100%</p>
                <p className="text-sm uppercase tracking-widest font-semibold text-white/80">Authentic Taste</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Premium Experience</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              About Hariom Rajwadi
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Hariom Rajwadi Tea Stall is more than just a destination for tea; it's a celebration of heritage and hospitality. Inspired by the rich traditions of Rajwadi culture, we bring you a tea experience that is truly royal.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our blend is carefully crafted using premium tea leaves and a unique mix of spices that has made us a favorite among tea connoisseurs. Whether you're starting your morning or taking a break, every cup at Hariom Rajwadi is a moment of pure bliss.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Signature Rajwadi Blend",
                "Authentic Preparation Methods",
                "Premium Quality Spices",
                "Warm & Welcoming Atmosphere"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="text-primary w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>

            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-foreground text-white rounded-full font-bold hover:bg-foreground/90 transition-all flex items-center gap-2"
            >
              Partner With Us
              <Award size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Simple Menu Section */}
      <section id="menu" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Our Specials</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Discover the flavors that make us famous. Made fresh daily.</p>
        </div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Rajwadi Special Chai", price: "₹25", desc: "Our signature blend with secret spices", img: chaiImg },
            { name: "Muskabun", price: "₹30", desc: "Fresh buttery bun, perfect with tea", img: muskabunImg },
            { name: "Pauha", price: "₹20", desc: "Deliciously spiced flattened rice snack", img: pauhaImg },
            { name: "Lassi", price: "₹40", desc: "Traditional sweet and creamy yogurt drink", img: lassiImg }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all h-full group">
                <div className="h-48 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardContent className="p-6 text-left">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg font-display">{item.name}</h3>
                    <span className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm">{item.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Branches Section */}
      <section id="branches" className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center mb-16">
          <span className="text-primary font-semibold tracking-wider text-sm uppercase">Visit Us</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">Our Branches</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Find us at your nearest location for an authentic Rajwadi tea experience.</p>
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 max-w-4xl">
          {[
            { name: "Maninagar Branch", location: "Maninagar, Ahmedabad, Gujarat" },
            { name: "CG Road Branch", location: "CG Road, Ahmedabad, Gujarat" }
          ].map((branch, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="hover-elevate border-border/50">
                <CardContent className="p-8 flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display mb-1">{branch.name}</h3>
                    <p className="text-muted-foreground">{branch.location}</p>
                    <div className="mt-4 flex gap-3">
                      <Button variant="outline" size="sm" className="rounded-full">View Map</Button>
                      <Button variant="ghost" size="sm" className="rounded-full">Get Directions</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-wider text-sm uppercase">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">Visit Us Today</h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <Card className="bg-primary text-white border-none shadow-lg">
                <CardContent className="p-8 space-y-6">
                  <h3 className="text-2xl font-bold font-display">Contact Info</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <Phone className="w-6 h-6 mt-1 opacity-80" />
                      <div>
                        <p className="font-medium opacity-80 text-sm mb-1">Phone Number</p>
                        <p className="text-xl font-bold">+91 96016 25187</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 mt-1 opacity-80" />
                      <div>
                        <p className="font-medium opacity-80 text-sm mb-1">Our Location</p>
                        <p className="text-lg leading-snug">
                          Hariom Rajwadi Tea Stall<br/>
                          (Address to be updated later)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Clock className="w-6 h-6 mt-1 opacity-80" />
                      <div>
                        <p className="font-medium opacity-80 text-sm mb-1">Opening Hours</p>
                        <p className="text-lg">Daily: 6:00 AM - 10:00 PM</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-secondary/30 rounded-2xl p-6 border border-border/50">
                <p className="text-muted-foreground italic text-center">
                  "The best conversations happen over a cup of chai."
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-full">
                <Coffee size={20} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl">Hariom Rajwadi</span>
            </div>
            
            <p className="text-gray-400 text-sm text-center md:text-right">
              © {new Date().getFullYear()} Hariom Rajwadi Tea Stall. All rights reserved.<br/>
              Owned by Ramesh Patel.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
