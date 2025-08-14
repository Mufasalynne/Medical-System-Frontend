import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { userAPI } from '../features/users/userAPI';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

type RegisterInputs = {
  firstName: string;
  lastName: string;
  email: string;
  contactPhone: string;
  address: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object({
  firstName: yup.string().max(50, 'Max 50 characters').required('First name is required'),
  lastName: yup.string().max(50, 'Max 50 characters').required('Last name is required'),
  email: yup.string().email('Invalid email').max(100, 'Max 100 characters').required('Email is required'),
  contactPhone: yup.string().max(50, 'Max 50 characters').required('Phone number is required'),
  address: yup.string().max(100, 'Max 100 characters').required('Address is required'),
  password: yup.string().min(6, 'Min 6 characters').max(255, 'Max 255 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

function Register() {
  const navigate = useNavigate();
  const [createUser, { isLoading }] = userAPI.useCreateUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    try {
      const response = await createUser(data).unwrap();
      toast.success('Registration successful! Please check your email for verification code.');
      setTimeout(() => {
        navigate('/register/verify', {
          state: { email: data.email },
        });
      }, 2000);
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-blue-900 via-slate-800 to-gray-900 backdrop-blur-md border border-white/20 rounded-3xl p-10 w-full max-w-2xl shadow-2xl"
      >
        <h1 className="text-4xl font-bold text-white text-center mb-8">Create Your Account</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-white text-sm mb-1 block">First Name</label>
            <input
              type="text"
              {...register('firstName')}
              placeholder="First Name"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.firstName && (
              <p className="text-red-400 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Last Name</label>
            <input
              type="text"
              {...register('lastName')}
              placeholder="Last Name"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.lastName && (
              <p className="text-red-400 text-sm mt-1">{errors.lastName.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="Email"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Phone Number</label>
            <input
              type="text"
              {...register('contactPhone')}
              placeholder="Phone Number"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.contactPhone && (
              <p className="text-red-400 text-sm mt-1">{errors.contactPhone.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Address</label>
            <input
              type="text"
              {...register('address')}
              placeholder="Address"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.address && (
              <p className="text-red-400 text-sm mt-1">{errors.address.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Password</label>
            <input
              type="password"
              {...register('password')}
              placeholder="Password"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="text-white text-sm mb-1 block">Confirm Password</label>
            <input
              type="password"
              {...register('confirmPassword')}
              placeholder="Confirm Password"
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={isLoading}
            className="col-span-full w-full bg-gradient-to-br from-blue-900 via-slate-800 to-gray-900 hover:from-blue-700 hover:to-cyan-500 text-white font-semibold py-3 rounded-xl mt-4 transition-all border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 shadow-md"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </motion.button>
        </form>

        <p className="text-white text-center mt-6 text-sm">
          Already have an account?{' '}
          <a href="/login" className="text-cyan-300 hover:underline">Login</a>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
