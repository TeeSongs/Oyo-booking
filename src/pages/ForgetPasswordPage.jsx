import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useNavigate, Link } from "react-router-dom"

function ForgotPasswordPage() {
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleRegenerateOtp = () => {
    setMessage("A new OTP has been sent to your registered number (mock).")
    setTimeout(() => setMessage(""), 4000)
  }

  const handleChangePassword = (e) => {
    e.preventDefault()
    if (!phone || !otp || !email || !password || !confirmPassword) {
      setMessage("Please fill all fields.")
      return
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.")
      return
    }
    setMessage("Password changed successfully (mock). Redirecting...")
    setTimeout(() => navigate("/login"), 2000)
  }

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

        <Link to="/login">
          <Button className="bg-[#521502] hover:bg-[#3a0e01] text-white">
            Log in
          </Button>
        </Link>
      </nav>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-center items-start md:items-center flex-1 px-6 md:px-20 gap-10 md:gap-20">

        {/* Left Illustration */}
        <div className="flex justify-center md:w-1/2 mb-10 md:mb-0">
          <div className="w-full max-w-md">
            <img
              src="/OyoPhotos/forget.png"
              alt="Forgot Password"
              className="rounded-2xl object-cover shadow-sm"
            />
          </div>
        </div>


        {/* Right Form */}
        <div className="md:w-1/2 max-w-md">
          <h2 className="text-2xl font-semibold italic text-[#521502] mb-6">
            Reset Your Password.
          </h2>

          <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
            <div className="space-y-1">
              <Label className="text-[#521502]">Registered Phone Number:</Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-[#521502]">OTP:</Label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
                />
                <Button
                  type="button"
                  onClick={handleRegenerateOtp}
                  className="bg-[#521502] hover:bg-[#3a0e01] text-white"
                >
                  Regenerate OTP
                </Button>
              </div>
              <p className="text-xs text-gray-500">A 6 digit OTP has been sent to your registered number</p>
            </div>

            <div className="space-y-1">
              <Label className="text-[#521502]">Registered Email Address:</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-[#521502]">New Password:</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-[#521502]">Confirm New Password:</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="border-[#521502] focus-visible:ring-[#521502] text-[#521502] placeholder:text-gray-400"
              />
            </div>

            {message && <p className="text-sm text-red-600">{message}</p>}

            <Button
              type="submit"
              className="w-full bg-[#521502] hover:bg-[#3a0e01] text-white"
            >
              Change Password
            </Button>

            <p className="text-xs text-gray-700 text-center mt-2">
              Remembered your password?{" "}
              <Link to="/login" className="text-[#521502] hover:underline">
                Log in here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage