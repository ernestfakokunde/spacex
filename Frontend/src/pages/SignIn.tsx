
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface SignInForm {
  email: string;
  password: string;
}

const SignIn = () => {
  const [formData, setFormData] = useState<SignInForm>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sign in with:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-4xl font-bold">A</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-white text-2xl font-bold mb-2">Sign in to your account</h1>
          <p className="text-gray-400 text-sm">Access your airdrop intelligence dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl shadow-xl p-8">
          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-300 text-sm font-semibold mb-2">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 placeholder:text-gray-500 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:bg-gray-700 focus:border-blue-500 transition"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="password" className="block text-gray-300 text-sm font-semibold">
                Password
              </label>
              <a href="#" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full px-4 py-3 placeholder:text-gray-500 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:bg-gray-700 focus:border-blue-500 transition"
                required
              />
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-3 rounded-lg hover:from-blue-500 hover:to-blue-400 transition duration-200 shadow-lg shadow-blue-500/20"
          >
            Sign In
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signUp" className="text-blue-400 hover:text-blue-300 font-semibold">
            Sign up
          </Link>
        </p>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-8">
          By signing in, you agree to our{" "}
          <a href="#" className="text-gray-400 hover:text-gray-300">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-gray-400 hover:text-gray-300">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignIn;