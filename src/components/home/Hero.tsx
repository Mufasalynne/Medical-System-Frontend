import { useNavigate } from 'react-router-dom';
import heroIMG from '../../assets/images/medic2.webp';
import hospitalIMG from '../../assets/images/hospital1.webp';
import nurseIMG from '../../assets/images/nurse1.webp';
import type { RootState } from '../../app/store';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

export const Hero = () => {
  const navigate = useNavigate();
  const userrole = useSelector((state: RootState) => state.user.user?.role);
  const userToken = useSelector((state: RootState) => state.user.token);

  const goToLogin = () => {
    if (!userToken) {
      navigate('/login');
    } else if (userrole === 'admin') {
      navigate('/admin/dashboard');
    } else if (userrole === 'doctor') {
      navigate('/doctor/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#070d1e] via-[#0f172a] to-[#0a0e1a] text-white font-poppins overflow-x-hidden">
      {/* Hero Header Section */}
      <section
        className="relative w-full overflow-hidden flex flex-col justify-center items-center py-24 px-6 md:px-16"
        style={{ backgroundImage: `url(${heroIMG})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-2xl z-0"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 text-center max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-cyan-400 drop-shadow-glow">
            Your Health, One Click Away
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-xl mx-auto">
            MediCare connects you with top-rated doctors, fast booking, and secure health management — anytime, anywhere.
          </p>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToLogin}
            className="mt-8 px-8 py-3 rounded-full text-white bg-gradient-to-r from-gray-800 to-blue-600 hover:from-blue-400 hover:to-cyan-600 shadow-xl transition-all border-2 border-blue-400"
          >
            Book Appointment
          </motion.button>
        </motion.div>
      </section>

      {/* Moving Hospital Themed Images */}
      <section className="relative py-16 px-4 md:px-16 bg-gradient-to-br from-[#0b1326] via-[#101a31] to-[#0b1326] overflow-hidden">
        <div className="absolute -top-10 left-0 w-full h-96 pointer-events-none opacity-20 animate-pulse scale-105">
          <motion.img
            src={hospitalIMG}
            alt="hospital"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 2 }}
            className="w-full h-full object-cover blur-sm"
          />
        </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          <motion.img
            src={nurseIMG}
            alt="nurse"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full max-w-sm rounded-1xl shadow-xl border-2 border-cyan-500/20 hover:scale-105 transition-transform"
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-cyan-300 mb-4">
              Excellence in Healthcare
            </h2>
            <p className="text-gray-300 text-lg">
              Our team of professionals ensures that every patient receives personalized and timely care using modern technology and human compassion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 md:px-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
        >
          💡 Why Choose MediCare?
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: '⚡ Fast Booking',
              desc: 'Schedule appointments in seconds, without the stress.',
            },
            {
              title: '🔒 Secure Records',
              desc: 'Your data is encrypted and protected.',
            },
            {
              title: '👩‍⚕️ Verified Doctors',
              desc: 'Get care from trusted, licensed professionals.',
            },
            {
              title: '💳 Easy Payment',
              desc: 'Simplified billing for patients and clinics.',
            },
            {
              title: '🌐 Telemedicine',
              desc: 'Access care from anywhere, anytime.',
            },
            {
              title: '📆 Personalized Reminders',
              desc: 'Never miss an appointment again.',
            },
            {
              title: '🩺 Modern Care',
              desc: 'AI-powered and patient-centered platform.',
            },
            {
              title: '🔔 24/7 Support',
              desc: 'We’re here whenever you need us.',
            },
            {
              title: '📊 Real-Time Updates',
              desc: 'Track your medical journey with confidence.',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-xl p-6 hover:shadow-xl hover:border-cyan-400 transition-all"
            >
              <h3 className="text-xl font-semibold text-cyan-300 mb-2">{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#0e1b34] via-[#121c3b] to-[#0e1b34] py-20 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-6 text-cyan-400"
        >
          Ready to Take Charge of Your Health?
        </motion.h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={goToLogin}
          className="px-10 py-3 rounded-full bg-gradient-to-r from-gray-800 to-blue-600 text-white text-lg font-medium shadow-md hover:bg-cyan-400 transition border-blue-400 border-2"
        >
          Get Started Now
        </motion.button>
      </section>
    </main>
  );
};

export default Hero;
