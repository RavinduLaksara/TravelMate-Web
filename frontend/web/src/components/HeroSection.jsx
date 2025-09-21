import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: "url('/hero-image.jpg')",
        }}
      >
        {/* Semi-transparent overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-4 mx-auto text-center text-white">
        <h1 className="mb-6 text-4xl font-bold md:text-6xl drop-shadow-lg">
          Gear Up for Your <br />
          <span className="text-primary">Next Journey</span>
        </h1>
        <p className="max-w-2xl mx-auto mb-8 text-lg md:text-xl opacity-90 drop-shadow">
          Premium travel essentials delivered to your door—backpacks, tents,
          gadgets and more.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-6 text-white transition-colors rounded-md bg-button h-11 hover:bg-button-hover"
          >
            All Products
          </Link>
          <Link
            to="/products?category=Camping-Gear"
            className="inline-flex items-center justify-center px-6 text-white transition-colors border border-white rounded-md h-11 hover:bg-white hover:text-slate-900"
          >
            Camping Gear
          </Link>
        </div>
      </div>
    </section>
  );
}
