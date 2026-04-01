import Link from 'next/link';
import Image from 'next/image';

export default function DirectionsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Find Our Location
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Visit our showroom to experience the beauty of our gemstones in person.
          We look forward to welcoming you!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Map Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4">📍 Our Location</h2>
          <div className="relative h-96 rounded-xl overflow-hidden bg-white/5 mb-4">
            {/* Google Maps Embed - Replace with your actual location */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316f7c7f8f%3A0x6b8f2e7c5e8f5e6f!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1645123456789!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
              title="Store Location"
            />
          </div>
          <p className="text-center text-white/40 text-sm">
            123 Gemstone Avenue, Jewel City, 12345, United States
          </p>
        </div>

        {/* Address & Directions */}
        <div className="space-y-6">
          {/* Address Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-4">📍 Address</h2>
            <div className="space-y-3">
              <p className="text-white/80">
                123 Gemstone Avenue<br />
                Jewel City, 12345<br />
                United States
              </p>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-400">
                  <path d="M3 5H21V19H3V5Z" strokeWidth="1.5"/>
                  <path d="M3 5L12 12L21 5" strokeWidth="1.5"/>
                </svg>
                <a href="mailto:hafiz.sajid.syed@gmail.com" className="text-white/60 hover:text-pink-400 transition-colors">
                  hafiz.sajid.syed@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-pink-400">
                  <path d="M22 16.92V19.92C22.0001 20.1985 21.9441 20.4742 21.8358 20.7294C21.7275 20.9845 21.569 21.2136 21.3701 21.4019C21.1712 21.5902 20.9362 21.734 20.6789 21.824C20.4215 21.914 20.1473 21.9481 19.88 21.924C16.74 21.5856 13.7869 20.3981 11.29 18.51C8.86895 16.6257 6.9771 14.1315 5.81 11.27C5.59588 10.7275 5.48885 10.1479 5.5 9.56C5.5002 9.0282 5.62544 8.5039 5.86446 8.032C6.10349 7.5601 6.44842 7.15427 6.87 6.85L9.86 4.67C10.0735 4.5119 10.326 4.41483 10.5907 4.38895C10.8554 4.36306 11.1216 4.40931 11.3606 4.52273C11.5996 4.63615 11.8018 4.81241 11.946 5.03278C12.0901 5.25315 12.1708 5.50901 12.18 5.77V8.84C12.1718 9.09613 12.0935 9.34503 11.9544 9.56031C11.8153 9.77558 11.6209 9.94916 11.39 10.06L9.43 10.99C9.93769 12.2993 10.7423 13.4703 11.78 14.41C12.7293 15.4127 13.9046 16.1727 15.21 16.63L16.13 14.66C16.2405 14.4289 16.4146 14.2343 16.6306 14.0953C16.8465 13.9562 17.0961 13.8781 17.3527 13.8703H20.41C20.9392 13.8777 21.4395 14.0965 21.7991 14.4751C22.1588 14.8536 22.3467 15.3606 22.32 15.88V16.92Z" strokeWidth="1.5"/>
                </svg>
                <a href="tel:+15551234567" className="text-white/60 hover:text-pink-400 transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-4">🕒 Business Hours</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-white/60">Monday - Friday</span>
                <span className="text-white/80 font-medium">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-white/60">Saturday</span>
                <span className="text-white/80 font-medium">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-white/60">Sunday</span>
                <span className="text-red-400 font-medium">Closed</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-green-400 text-sm flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 6L9 17L4 12" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                We&apos;re open for walk-ins! No appointment needed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Here Section */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
          <div className="text-4xl mb-3">🚗</div>
          <h3 className="text-xl font-bold mb-2">By Car</h3>
          <p className="text-white/60 text-sm">
            Located off Highway 101, exit 45. Free parking available behind the building.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
          <div className="text-4xl mb-3">🚌</div>
          <h3 className="text-xl font-bold mb-2">Public Transit</h3>
          <p className="text-white/60 text-sm">
            Bus routes 5, 12, and 27 stop at Gemstone Avenue. 5-minute walk to our showroom.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
          <div className="text-4xl mb-3">🚶</div>
          <h3 className="text-xl font-bold mb-2">Walking</h3>
          <p className="text-white/60 text-sm">
            Located in the Jewel District, between 5th and 6th Avenue. Easy walking access.
          </p>
        </div>
      </div>

      {/* Landmarks Section */}
      <div className="mt-12 bg-white/5 rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Nearby Landmarks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-2xl">🏛️</span>
            <div>
              <p className="font-semibold">City Museum</p>
              <p className="text-white/40 text-xs">0.3 miles</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-2xl">🌳</span>
            <div>
              <p className="font-semibold">Central Park</p>
              <p className="text-white/40 text-xs">0.5 miles</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-2xl">☕</span>
            <div>
              <p className="font-semibold">Crystal Cafe</p>
              <p className="text-white/40 text-xs">Across the street</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <span className="text-2xl">🅿️</span>
            <div>
              <p className="font-semibold">Parking Garage</p>
              <p className="text-white/40 text-xs">Behind building</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Showroom</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer">
            <Image
              src="/n1.jpeg"
              alt="Showroom entrance"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm">View</span>
            </div>
          </div>
          <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer">
            <Image
              src="/n2.jpeg"
              alt="Gemstone display"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm">View</span>
            </div>
          </div>
          <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer">
            <Image
              src="/n3.jpeg"
              alt="Jewelry collection"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm">View</span>
            </div>
          </div>
          <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer md:hidden lg:block">
            <Image
              src="/n4.jpeg"
              alt="Customer service"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm">View</span>
            </div>
          </div>
          <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer md:hidden lg:block">
            <Image
              src="/n5.jpeg"
              alt="Gemstone workshop"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm">View</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3">Need Help Finding Us?</h2>
          <p className="text-white/60 mb-6">
            Call us and we&apos;ll guide you to our location
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="tel:+15551234567"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92V19.92C22.0001 20.1985 21.9441 20.4742 21.8358 20.7294C21.7275 20.9845 21.569 21.2136 21.3701 21.4019C21.1712 21.5902 20.9362 21.734 20.6789 21.824C20.4215 21.914 20.1473 21.9481 19.88 21.924C16.74 21.5856 13.7869 20.3981 11.29 18.51C8.86895 16.6257 6.9771 14.1315 5.81 11.27C5.59588 10.7275 5.48885 10.1479 5.5 9.56C5.5002 9.0282 5.62544 8.5039 5.86446 8.032C6.10349 7.5601 6.44842 7.15427 6.87 6.85L9.86 4.67C10.0735 4.5119 10.326 4.41483 10.5907 4.38895C10.8554 4.36306 11.1216 4.40931 11.3606 4.52273C11.5996 4.63615 11.8018 4.81241 11.946 5.03278C12.0901 5.25315 12.1708 5.50901 12.18 5.77V8.84C12.1718 9.09613 12.0935 9.34503 11.9544 9.56031C11.8153 9.77558 11.6209 9.94916 11.39 10.06L9.43 10.99C9.93769 12.2993 10.7423 13.4703 11.78 14.41C12.7293 15.4127 13.9046 16.1727 15.21 16.63L16.13 14.66C16.2405 14.4289 16.4146 14.2343 16.6306 14.0953C16.8465 13.9562 17.0961 13.8781 17.3527 13.8703H20.41C20.9392 13.8777 21.4395 14.0965 21.7991 14.4751C22.1588 14.8536 22.3467 15.3606 22.32 15.88V16.92Z" strokeWidth="1.5"/>
              </svg>
              Call for Directions
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-all inline-flex items-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 6L12 13L2 6M22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6M22 6L2 6" strokeWidth="1.5"/>
              </svg>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}