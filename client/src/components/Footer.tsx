import { SiFacebook, SiInstagram, SiTaketwointeractivesoftware } from "@icons-pack/react-simple-icons";
import {
  
  BikeIcon,
  MapPinCheck,
  PhoneCall,
  MailCheck,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#143f26] text-white">

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3 mb-6">

              <BikeIcon size={32} />

              <h2 className="text-3xl font-bold">
                Instacart
              </h2>

            </div>

            <p className="text-green-100 leading-8">
              Bringing fresh, organic groceries straight
              from local farms to your doorstep.
              Nourish your home with Earth's finest.
            </p>

            <div className="flex gap-4 mt-8">

              <div className="w-11 h-11 rounded-xl bg-white/10 flex justify-center items-center hover:bg-white/20 transition">
                <SiFacebook size={20} />
              </div>

              <div className="w-11 h-11 rounded-xl bg-white/10 flex justify-center items-center hover:bg-white/20 transition">
                <SiTaketwointeractivesoftware size={20} />
              </div>

              <div className="w-11 h-11 rounded-xl bg-white/10 flex justify-center items-center hover:bg-white/20 transition">
                <SiInstagram size={20} />
              </div>

            </div>

          </div>

          {/* Links */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              Quick Links
            </h3>

            <ul className="space-y-5 text-green-100">

              <li>All Products</li>

              <li>Flash Deals</li>

              <li>Track Order</li>

              <li>Delivery Partner</li>

            </ul>

          </div>

          {/* Customer */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              Customer Service
            </h3>

            <ul className="space-y-5 text-green-100">

              <li>My Account</li>

              <li>Order History</li>

              <li>Addresses</li>

              <li>Help Center</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              Contact Us
            </h3>

            <div className="space-y-6 text-green-100">

              <div className="flex gap-3">
                <MapPinCheck size={18} className="mt-1" />
                <span>123 Green Valley Rd, Portland</span>
              </div>

              <div className="flex gap-3">
                <PhoneCall size={18} />
                <span>+1 (111) 123-4567</span>
              </div>

              <div className="flex gap-3">
                <MailCheck size={18} />
                <span>hello@example.com</span>
              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex justify-between flex-wrap gap-5 text-green-200 text-sm">

          <p>
            © 2026 GreatStack. All rights reserved.
          </p>

          <div className="flex gap-8">

            <a href="#">Privacy Policy</a>

            <a href="#">Terms of Service</a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;