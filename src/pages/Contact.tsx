
import React from 'react';

import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif mb-6">Get in Touch</h1>
          <p className="text-gray-500 max-w-xl mx-auto">We're here to assist you with your orders, style queries, or any feedback you may have.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-2">Our Boutique</h4>
                <p className="text-gray-500">123 Luxury Lane, Civil Lines, Jaipur, Rajasthan 302001, India</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-2">Email Us</h4>
                <p className="text-gray-500">care@navnari.com<br/>info@navnari.com</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-2">Call Us</h4>
                <p className="text-gray-500">+91 98765 43210<br/>Mon-Sat: 10:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          <form className="bg-white p-10 rounded-3xl shadow-xl space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input type="text" className="w-full p-4 border rounded-xl outline-none focus:border-primary" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" className="w-full p-4 border rounded-xl outline-none focus:border-primary" placeholder="Your email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <input type="text" className="w-full p-4 border rounded-xl outline-none focus:border-primary" placeholder="How can we help?" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea className="w-full p-4 border rounded-xl outline-none focus:border-primary h-32" placeholder="Tell us more..."></textarea>
            </div>
            <button className="w-full bg-black text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-lg font-bold uppercase tracking-widest text-xs">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
