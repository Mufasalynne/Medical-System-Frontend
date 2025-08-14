import { motion } from "framer-motion";
import { FaTwitter, FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative bg-gradient-to-br from-gray-950 to-blue-800 text-white px-6 py-16 backdrop-blur-md"
    >
      {/* Glowing top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-64 bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 rounded-full blur-sm animate-pulse" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Services */}
        <nav>
          <h6 className="text-xl font-semibold mb-4 text-cyan-200 tracking-wide">Services</h6>
          {["Appointment Booking", "Patient Records", "Doctor Management", "Billing & Payments"].map((item, idx) => (
            <a
              key={idx}
              className="block mb-2 text-sm hover:text-cyan-300 transition-all duration-200 hover:pl-2"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Company */}
        <nav>
          <h6 className="text-xl font-semibold mb-4 text-cyan-200 tracking-wide">Company</h6>
          {["About Us", "Contact", "Our Clinics", "Careers"].map((item, idx) => (
            <a
              key={idx}
              className="block mb-2 text-sm hover:text-cyan-300 transition-all duration-200 hover:pl-2"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Contact */}
        <nav>
          <h6 className="text-xl font-semibold mb-4 text-cyan-200 tracking-wide">Contact Us</h6>
          <p className="mb-2 text-sm">📧 lynne0uma2003@gmail.com</p>
          <p className="mb-2 text-sm">📞 +254 703 622 733</p>
          <p className="mb-2 text-sm">🏠 7851 89021</p>
          <p className="mb-2 text-sm">📍 Nairobi, Kenya</p>
          <p className="text-sm font-bold text-cyan-100">For any more inquiries, please contact us.</p>
        </nav>

        {/* Socials */}
        <nav>
          <h6 className="text-xl font-semibold mb-4 text-cyan-200 tracking-wide">Connect</h6>
          <div className="flex space-x-6 mb-4">
            {[
              { icon: <FaTwitter />, link: "https://x.com/ouma86421" },
              { icon: <FaYoutube />, link: "https://youtube.com/" },
              { icon: <FaFacebook />, link: "https://www.facebook.com/lynne.ouma.18" },
              { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/lynne-ouma/" },
            ].map(({ icon, link }, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-300 transition-transform transform hover:scale-125 text-2xl"
              >
                {icon}
              </a>
            ))}
          </div>
          <p className="text-cyan-100 text-sm">Follow us for updates & news</p>
        </nav>
      </div>

      {/* Footer Bottom */}
      <div className="mt-14 text-center text-xs text-cyan-100 tracking-widest uppercase">
        © {new Date().getFullYear()} MediCare | Built with 💙 in Kenya
      </div>
    </motion.footer>
  );
};

export default Footer;
