import { Hotel, Calendar, Globe2 } from "lucide-react";

export default function WhyBookUs() {
  return (
    <section className="py-32 bg-gray-50">
      {/* Title */}
      <div className="text-center mb-12 max-w-2xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#521502]">
          Why book from us?
        </h2>
        <p className="text-[#000000] mt-4">
          We provide everything necessary for booking your favorite vacation home,
          ensuring a secure and confident reservation process.
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 justify-center place-items-center">
        {/* Stress-Free Reservations */}
        <div className="bg-[#521502] rounded-xl shadow-md p-6 text-center hover:shadow-lg transition max-w-sm">
          <Hotel className="w-10 h-10 mx-auto text-white mb-4" />
          <h3 className="font-semibold text-lg mb-2 text-[#F4F3F3]">
            Stress-Free Reservations
          </h3>
          <p className="text-[#F4F3F3] text-sm">
            Save yourself the stress of coming down to your desired venue to make reservations.
          </p>
        </div>

        {/* Availability */}

        <div className="bg-[#521502] rounded-xl shadow-md p-6 text-center hover:shadow-lg transition max-w-sm">
          <Calendar className="w-10 h-10 mx-auto text-[#F4F3F3] mb-4" />
          <h3 className="font-semibold text-lg mb-2 text-[#F4F3F3]">Availability</h3>
          <p className="text-[#F4F3F3] text-sm">
            You tend to know the availability of your desired venue for your vacation or event.
          </p>
        </div>

        {/* Booking & Exploration */}
        
        <div className="bg-[#521502] rounded-xl shadow-md p-6 text-center hover:shadow-lg transition max-w-sm">
          <Globe2 className="w-10 h-10 mx-auto text-[#F4F3F3] mb-4" />
          <h3 className="font-semibold text-lg mb-2 text-[#F4F3F3]">
            Booking & Exploration
          </h3>
          <p className="text-[#F4F3F3] text-sm">
            You can explore the wide range of hotels, event centers and all recreational centers available
            for visitation and for booking.
          </p>
        </div>
      </div>
    </section>
  );
}
