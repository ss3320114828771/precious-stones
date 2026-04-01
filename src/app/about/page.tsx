import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          About Us
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Discover the story, passion, and tradition behind Precious Stones Factory
        </p>
      </div>

      {/* Our Story Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-white/80 leading-relaxed">
            Established in 1990, Precious Stones Factory is a family‑owned business dedicated to bringing
            the world&apos;s finest gemstones to discerning customers. We source directly from mines and
            cut every stone with precision to reveal its natural brilliance.
          </p>
          <p className="text-white/80 leading-relaxed">
            Our journey began with a passion for gemstones and a commitment to quality. Today, we serve
            customers worldwide, offering an exquisite collection of precious and semi-precious stones
            that are ethically sourced and expertly crafted.
          </p>
          <div className="flex gap-4 pt-4">
            <Link
              href="/products"
              className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
            >
              Shop Now
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/n1.jpeg"
            alt="Our workshop"
            fill
            className="object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:scale-105 transition-all duration-300">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
          <p className="text-white/70 leading-relaxed">
            To provide ethically sourced, high‑quality gemstones that inspire beauty, promote wellness,
            and bring positive energy into people&apos;s lives. We are committed to sustainability, craftsmanship,
            and customer satisfaction.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:scale-105 transition-all duration-300">
          <div className="text-5xl mb-4">👁️</div>
          <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
          <p className="text-white/70 leading-relaxed">
            To become the world&apos;s most trusted source for precious gemstones, known for our exceptional
            quality, ethical practices, and dedication to preserving the natural beauty of earth&apos;s treasures.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-10">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
            <div className="text-4xl mb-3">💎</div>
            <h3 className="font-semibold mb-2">Quality First</h3>
            <p className="text-white/50 text-sm">Only the finest gemstones make it to our collection</p>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
            <div className="text-4xl mb-3">🌱</div>
            <h3 className="font-semibold mb-2">Ethical Sourcing</h3>
            <p className="text-white/50 text-sm">Responsible mining and fair trade practices</p>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="font-semibold mb-2">Expert Craftsmanship</h3>
            <p className="text-white/50 text-sm">Each stone cut with precision and care</p>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
            <div className="text-4xl mb-3">❤️</div>
            <h3 className="font-semibold mb-2">Customer First</h3>
            <p className="text-white/50 text-sm">Your satisfaction is our top priority</p>
          </div>
        </div>
      </div>

      {/* Health Benefits Section */}
      <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-3">Health & Wellness Benefits</h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Gemstones have been cherished for centuries for their healing properties and positive energy
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-3">
              💪
            </div>
            <h3 className="font-semibold mb-2">Physical Healing</h3>
            <p className="text-white/50 text-sm">
              Gemstones are believed to support physical well-being, boost immunity, and promote overall vitality
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-3">
              🧘
            </div>
            <h3 className="font-semibold mb-2">Emotional Balance</h3>
            <p className="text-white/50 text-sm">
              Promote emotional stability, reduce stress, bring inner peace, and enhance mental clarity
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center text-3xl mb-3">
              ✨
            </div>
            <h3 className="font-semibold mb-2">Spiritual Growth</h3>
            <p className="text-white/50 text-sm">
              Enhance meditation, deepen spiritual awareness, and attract positive energy into your life
            </p>
          </div>
        </div>
      </div>

      {/* Popular Gemstones */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-10">Popular Gemstones</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center group cursor-pointer">
            <div className="relative h-32 w-32 mx-auto mb-3 rounded-full overflow-hidden">
              <Image
                src="/n2.jpeg"
                alt="Amethyst"
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="font-semibold">Amethyst</h3>
            <p className="text-white/40 text-sm">Calm & Clarity</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="relative h-32 w-32 mx-auto mb-3 rounded-full overflow-hidden">
              <Image
                src="/n3.jpeg"
                alt="Rose Quartz"
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="font-semibold">Rose Quartz</h3>
            <p className="text-white/40 text-sm">Love & Healing</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="relative h-32 w-32 mx-auto mb-3 rounded-full overflow-hidden">
              <Image
                src="/n4.jpeg"
                alt="Citrine"
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="font-semibold">Citrine</h3>
            <p className="text-white/40 text-sm">Prosperity</p>
          </div>
          <div className="text-center group cursor-pointer">
            <div className="relative h-32 w-32 mx-auto mb-3 rounded-full overflow-hidden">
              <Image
                src="/n5.jpeg"
                alt="Clear Quartz"
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="font-semibold">Clear Quartz</h3>
            <p className="text-white/40 text-sm">Energy & Clarity</p>
          </div>
        </div>
      </div>

      {/* Founder Section */}
      <div className="bg-white/5 rounded-2xl p-8 md:p-12 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-28 h-28 mx-auto bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-4xl mb-6 shadow-lg">
            📿
          </div>
          <h2 className="text-2xl font-bold mb-2">Hafiz Sajid Syed</h2>
          <p className="text-pink-400 mb-4">Founder & Administrator</p>
          <p className="text-white/70 leading-relaxed mb-4">
            With over 30 years of experience in the gemstone industry, Hafiz Sajid Syed brings unparalleled
            expertise, passion, and dedication to every piece. His vision has guided Precious Stones Factory
            to become a trusted name in the world of fine gemstones.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="mailto:hafiz.sajid.syed@gmail.com"
              className="text-white/50 hover:text-pink-400 transition-colors"
            >
              📧 hafiz.sajid.syed@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold mb-4">Ready to Find Your Perfect Gemstone?</h2>
        <Link
          href="/products"
          className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
        >
          Explore Our Collection
        </Link>
      </div>
    </div>
  );
}