import { motion } from 'framer-motion';
import ClinicManager from '../../assets/images/medic2.webp';
import { useEffect, useState } from 'react';

const About = () => {
  const [patients, setPatients] = useState(0);
  const [appointments, setAppointments] = useState(0);

  // Fake counters
  useEffect(() => {
    let p = 0, a = 0;
    const interval = setInterval(() => {
      if (p < 5000) setPatients(prev => prev + 100);
      if (a < 12000) setAppointments(prev => prev + 200);
      if (p >= 5000 && a >= 12000) clearInterval(interval);
      p += 100;
      a += 200;
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 to-blue-950 text-white py-12 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex flex-col-reverse md:flex-row items-center justify-between gap-12"
      >
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-300">About MediCare</h2>
          <p className="text-lg leading-relaxed text-gray-200">
            MediCare is the future of medical care - blending efficiency, clarity, and compassion into one unified platform.
          </p>
          <p className="text-lg leading-relaxed text-gray-300">
            From booking appointments to secure patient data handling, we empower both healthcare providers and patients to work smarter.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-blue-800/30 p-4 rounded-lg shadow-lg text-center hover:bg-blue-700/50 transition">
              <p className="text-3xl font-extrabold text-blue-400">{patients.toLocaleString()}+</p>
              <p className="text-sm">Patients Served</p>
            </div>
            <div className="bg-blue-800/30 p-4 rounded-lg shadow-lg text-center hover:bg-blue-700/50 transition">
              <p className="text-3xl font-extrabold text-blue-400">{appointments.toLocaleString()}+</p>
              <p className="text-sm">Appointments Booked</p>
            </div>
          </div>

          <div className="mt-6">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              className="inline-block bg-gradient-to-r from-gray-800 to-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full text-white font-semibold transition-all border-2 border-blue-400"
            >
              Learn More
            </motion.a>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <motion.img
            src={ClinicManager}
            alt="Clinic Management"
            className="rounded-2xl shadow-2xl w-full h-full object-cover"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
        </div>
      </motion.div>

      {/* Highlighted Feature */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16 bg-blue-900/50 p-6 md:p-12 rounded-2xl shadow-xl text-center"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-blue-300 mb-4">Seamless Integration, Secure Communication</h3>
        <p className="text-gray-300 max-w-2xl mx-auto mb-6">
          We believe healthcare should be personal, accessible, and beautifully managed. Medicare helps clinics reduce admin tasks while improving patient trust and speed of service.
        </p>

        {/* Embedded Video Placeholder */}
        <div className="aspect-video w-full md:w-3/4 mx-auto rounded-xl overflow-hidden shadow-lg border border-blue-700/40">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/w4aLThuU008"
            title="MediBook Overview"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-xl"
          ></iframe>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
