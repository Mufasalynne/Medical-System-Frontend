import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'sonner';

type ContactInputs = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const schema = yup.object({
  name: yup.string().max(100, 'Max 100 characters').required('Name is required'),
  email: yup.string().email('Invalid email').max(100, 'Max 100 characters').required('Email is required'),
  phone: yup.string().max(20, 'Max 20 characters').required('Phone number is required'),
  message: yup.string().max(1000, 'Max 1000 characters').required('Message is required'),
});

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<ContactInputs> = async (data) => {
    try {
      const response = await fetch('http://localhost:8081/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }
      toast.success('Message sent! We will get back to you soon.');
      reset();
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-6">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg shadow-2xl rounded-2xl p-10 border border-white/20">
        <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow">
          Let’s Connect
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <input
              type="text"
              {...register('name')}
              placeholder="Your Name"
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 transition border-2 border-blue-400"
            />
            {errors.name && <p className="text-red-400 mt-1 text-sm">{errors.name.message}</p>}
          </div>

          <div>
            <input
              type="email"
              {...register('email')}
              placeholder="Your Email"
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 transition border-2 border-blue-400"
            />
            {errors.email && <p className="text-red-400 mt-1 text-sm">{errors.email.message}</p>}
          </div>

          <div>
            <input
              type="text"
              {...register('phone')}
              placeholder="Phone Number"
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 transition border-2 border-blue-400"
            />
            {errors.phone && <p className="text-red-400 mt-1 text-sm">{errors.phone.message}</p>}
          </div>

          <div>
            <textarea
              {...register('message')}
              placeholder="Your Message"
              rows={5}
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none border-2 border-blue-400"
            />
            {errors.message && <p className="text-red-400 mt-1 text-sm">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 text-lg font-semibold bg-gradient-to-r from-gray-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 text-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-blue-400"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-bars loading-md" /> Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
