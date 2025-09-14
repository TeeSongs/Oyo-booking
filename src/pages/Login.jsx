import { useState } from "react";
import { Eye, EyeOff, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Normally you'd validate login with backend here
    if (email && password) {
      console.log("Login successful:", { email, password });
      navigate("/profile"); // ✅ Redirect after login
    } else {
      alert("Please fill in both fields.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-white shadow-sm">
        <h2 className="text-xl font-bold text-[#521502]">OYO BOOKING.COM</h2>

        <ul className="hidden md:flex gap-6 text-[#521502] font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/hotel">Hotel</Link></li>
          <li><Link to="/event-centre">Event Centre</Link></li>
          <li><Link to="/open-space">Open Space</Link></li>
          <li><Link to="/faq">FAQ</Link></li>
        </ul>

        {/* Navbar Sign up link */}
        <Link to="/signup">
          <Button className="bg-[#521502] hover:bg-[#3a0e01] text-white">
            Sign up
          </Button>
        </Link>
      </nav>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-center items-center flex-1 px-6 md:px-20">
        {/* Left Icon */}
        <div className="flex justify-center md:w-1/2 mb-10 md:mb-0">
          <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center rounded-full border-[10px] border-[#521502] bg-gray-200">
            <User className="w-32 h-32 md:w-40 md:h-40 text-[#521502]" />
          </div>
        </div>

        {/* Right Form */}
        <div className="md:w-1/2 max-w-md">
          <h2 className="text-2xl font-semibold italic text-[#521502] mb-6">
            Welcome Back.
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div className="space-y-1">
              <Label className="text-[#521502]">Email:</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Registered Email:"
                className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <Label className="text-[#521502]">Password:</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password:"
                  className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#521502]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm text-[#521502]">
              <label className="flex items-center gap-2">
                <Checkbox className="border-[#521502]" />
                Remember me
              </label>
              <Link to="/forgot-password" className="hover:underline text-[#521502]">
                Forgot Password
              </Link>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full bg-[#521502] hover:bg-[#3a0e01] text-white"
            >
              Log in
            </Button>

            {/* Sign Up Note with Link */}
            <p className="text-xs text-gray-700 text-center mt-2">
              Don’t have an existing account?{" "}
              <Link to="/signup" className="text-[#521502] hover:underline">
                Sign up here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
