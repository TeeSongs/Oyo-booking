import React, { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera } from "lucide-react";
import Cropper from "react-easy-crop";
import getCroppedImg from "../utils/cropImage";

const WelcomePage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [profileData, setProfileData] = useState(() => {
    return JSON.parse(localStorage.getItem("profileData")) || {};
  });

  const [imageSrc, setImageSrc] = useState(profileData.image || "");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropper, setShowCropper] = useState(false);

  // Listen to localStorage changes to update name in real-time
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedProfile = JSON.parse(localStorage.getItem("profileData")) || {};
      setProfileData(updatedProfile);
      setImageSrc(updatedProfile.image || "");
    };

    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const userName = profileData.name || "Guest";

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  };

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSaveCroppedImage = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
      setImageSrc(croppedImage);
      setShowCropper(false);

      // Save updated image to localStorage
      const updatedProfile = { ...profileData, image: croppedImage };
      localStorage.setItem("profileData", JSON.stringify(updatedProfile));
      setProfileData(updatedProfile);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveAndProceed = () => navigate("/");
  const handleSkipAndProceed = () => navigate("/");

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 w-full max-w-6xl mx-auto py-10 px-6">
        {/* LEFT IMAGE */}
        <div className="md:w-1/2 w-full">
          <img
            src="/OyoPhotos/Rectangle 683.png"
            alt="Welcome Illustration"
            className="w-full h-full object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* RIGHT MESSAGE */}
        <div className="md:w-1/2 w-full h-full flex flex-col justify-center items-center gap-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#4A1D0F]">
            Welcome to Oyo Booking
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#4A1D0F]">
            {userName}
          </h2>
          <p className="text-gray-600 text-lg">We hope you love it here.</p>

          <p className="text-[#521502] text-lg mt-16">Please set a display picture</p>

          {/* Avatar / Cropper */}
          <div className="relative w-44 h-44 rounded-full border-4 border-[#4A1D0F] shadow-lg overflow-hidden cursor-pointer flex items-center justify-center bg-gray-100">
            {showCropper && imageSrc ? (
              <>
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  cropShape="round"
                  showGrid={false}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                />
                <button
                  onClick={handleSaveCroppedImage}
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#521502] text-white px-4 py-2 rounded-md"
                >
                  Crop
                </button>
              </>
            ) : imageSrc ? (
              <img
                src={imageSrc}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
                onClick={() => setShowCropper(true)}
              />
            ) : (
              <Camera size={40} className="text-gray-500 opacity-80" />
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleImageChange}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-4 w-full max-w-xs mt-6">
            <button
              className="bg-[#521502] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#5c2b1d] transition w-full"
              onClick={handleSaveAndProceed}
            >
              Save & Proceed
            </button>
            <button
              className="bg-[#A60000] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#B00000] transition w-full"
              onClick={handleSkipAndProceed}
            >
              Skip & Proceed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
