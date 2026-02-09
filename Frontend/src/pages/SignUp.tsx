import { useState } from 'react';
import { Link } from 'react-router-dom';

interface SignUpForm {
  email: string;
  password: string;
  confirmPassword: string;
  username: string;
}

const SignUp = () => {
  const [formData, setFormData] = useState<SignUpForm>({
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    console.log("Sign up with:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-linear-to-br from-orange-400 to-orange-600 rounded-3xl flex items-center justify-center">
            <span className="text-white text-4xl font-bold">A</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-white text-2xl font-bold mb-2">Create your account</h1>
          <p className="text-gray-400">Join AlphaFarm to get the latest airdrop insights and alphas</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-8">
          {/* Username */}
          <div className="mb-6">
            <label htmlFor="username" className="block text-gray-700 text-sm font-semibold mb-2">
              Username
            </label>
            <div className="relative">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-orange-400 transition placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">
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
                className="w-full px-4 py-3 placeholder:text-gray-400 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-orange-400 transition"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-semibold mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full placeholder:text-gray-400 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-orange-400 transition"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-semibold mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full placeholder:text-gray-400 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-orange-400 transition"
                required
              />
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-orange-400 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-orange-500 hover:to-orange-600 transition duration-200"
          >
            Sign Up
          </button>
        </form>

        {/* Sign In Link */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/signin" className="text-orange-400 hover:text-orange-300 font-semibold">
            Sign In
          </Link>
        </p>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-8">
          By signing up, you agree to our{" "}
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
};

export default SignUp;