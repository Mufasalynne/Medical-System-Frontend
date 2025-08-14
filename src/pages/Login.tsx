
import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLocation } from 'react-router';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { loginAPI } from '../features/login/loginAPI';
import { loginSuccess } from '../features/users/userSlice';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { SparklesIcon } from 'lucide-react';

type LoginInputs = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup.string().email('Invalid email').max(100, 'Max 100 characters').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').max(255, 'Max 255 characters').required('Password is required'),
});

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const emailFromState = location.state?.email || '';
  const [loginUser, { isLoading }] = loginAPI.useLoginUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: emailFromState,
    },
  });

  const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
    try {
      const response = await loginUser(data).unwrap();
      dispatch(loginSuccess({ token: response.token, user: response.user }));
      toast.success('Login successful! Redirecting to dashboard...');
      if (response.user.role === 'admin') {
        navigate('/admin/dashboard/appointments');
      } else if (response.user.role === 'doctor') {
        navigate('/doctor/dashboard/appointments');
      } else {
        navigate('/user/dashboard/appointments');
      }
    } catch (error) {
      toast.error('Login failed. Please check your credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-slate-800 to-gray-900 p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-gradient-to-br from-blue-950 via-slate-900 to-gray-900 border border-white/20 rounded-3xl p-10 shadow-2xl relative overflow-hidden backdrop-blur-md"
      >
        <SparklesIcon className="absolute top-4 right-4 text-cyan-300 animate-pulse" size={28} />
        <h1 className="text-4xl font-bold text-white text-center mb-8">Welcome Back</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-white text-sm mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-900 via-slate-800 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
              placeholder="email"
              readOnly={!!emailFromState}
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-white text-sm mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full px-4 py-3 bg-gradient-to-br from-blue-900 via-slate-800 to-gray-900 text-white placeholder:text-gray-300 border border-cyan-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
              placeholder="password"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="w-full bg-gradient-to-br from-blue-800 via-cyan-700 to-blue-900 text-white py-3 rounded-xl font-semibold transition-all shadow-lg border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex justify-center items-center space-x-2">
                <span className="loading loading-bars loading-sm text-cyan-300" />
                <span>Logging in...</span>
              </span>
            ) : (
              'Login'
            )}
          </motion.button>
        </form>

        <div className="mt-6 text-center text-sm text-white space-y-2">
          <p>
            Don’t have an account?{' '}
            <a href="/register" className="text-cyan-300 hover:underline">
              Register
            </a>
          </p>
          <p>
            <a href="/" className="text-cyan-300 hover:underline">
              ← Back to Home
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
