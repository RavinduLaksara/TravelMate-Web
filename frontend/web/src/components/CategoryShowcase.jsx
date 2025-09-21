import { Link } from "react-router-dom";

const categories = [
  {
    name: "Backpacks",
    description: "Comfortable, spacious, and built to carry every adventure.",
    image: "/backpacks.jpg",
    href: "/products?category=Backpacks",
    color: "from-rose-100 to-pink-100",
  },
  {
    name: "Electronics",
    description: "Portable power and smart gadgets to keep you connected.",
    image: "/electronics.jpg",
    href: "/products?category=Electronics",
    color: "from-blue-100 to-slate-100",
  },
  {
    name: "Camera Accessories",
    description: "Protect, power, and perfect every shot on the road.",
    image: "/cameras.jpg",
    href: "/products?category=Camera-Accessories",
    color: "from-amber-100 to-orange-100",
  },
];

export default function CategoryShowcase() {
  return (
    <section className="py-16">
      <div className="max-w-6xl px-4 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Shop by Category
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500">
            Browse our curated collections to find exactly what your trip
            demands.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.href}
              className="block group"
            >
              <div className="overflow-hidden transition-all duration-300 bg-white border rounded-lg hover:shadow-xl">
                <div className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-20 group-hover:opacity-30 transition-opacity`}
                    ></div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-semibold transition-colors group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
