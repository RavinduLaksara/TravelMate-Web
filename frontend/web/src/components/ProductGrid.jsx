import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/productsSlice";
import { addToCart } from "../store/slices/cartSlice";

export default function ProductGrid({
  initialCategory = "",
  initialFeatured = false,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const {
    list: products,
    loading,
    total,
    pages: totalPages,
  } = useSelector((s) => s.products);

  useEffect(() => {
    const params = {};
    const category = searchParams.get("category") || initialCategory;
    const featured = searchParams.get("featured") === "true" || initialFeatured;
    const brands = (searchParams.get("brands") || "")
      .split(",")
      .filter(Boolean);
    const scentFamilies = (searchParams.get("scentFamilies") || "")
      .split(",")
      .filter(Boolean);
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort");

    if (category) params.category = category;
    if (featured) params.featured = true;
    if (brands.length > 0) params.brand = brands.join(",");
    if (scentFamilies.length > 0) params.scentFamily = scentFamilies.join(",");
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (search) params.keyword = search;
    if (sort) params.sort = sort;

    params.page = currentPage;
    params.limit = 12;

    dispatch(fetchProducts(params));
  }, [searchParams, currentPage, initialCategory, initialFeatured, dispatch]);

  const handleAddToCart = async (product) => {
    try {
      dispatch(
        addToCart({
          product: product._id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || "/placeholder.svg",
          qty: 1,
        })
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const StarIcon = (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.402 8.168L12 18.896l-7.336 3.868 1.402-8.168L.132 9.21l8.2-1.192L12 .587z" />
    </svg>
  );
  const CartIcon = (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
  const HeartIcon = (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white border rounded-lg animate-pulse">
            <div className="p-4">
              <div className="mb-4 rounded-lg aspect-square bg-slate-100"></div>
              <div className="h-4 mb-2 rounded bg-slate-100"></div>
              <div className="w-2/3 h-3 mb-4 rounded bg-slate-100"></div>
              <div className="h-6 rounded bg-slate-100"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="mb-4">
          <CartIcon className="w-16 h-16 mx-auto text-slate-400" />
        </div>
        <h3 className="mb-2 text-lg font-semibold">No products found</h3>
        <p className="mb-4 text-slate-500">
          Try adjusting your filters or search terms
        </p>
        <button
          onClick={() => (window.location.href = "/products")}
          className="inline-flex items-center justify-center h-10 px-4 border rounded-md border-slate-200 text-slate-700 hover:bg-slate-100"
        >
          View All Products
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing {products.length} of {total} products
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product._id}
            className="flex flex-col overflow-hidden transition-shadow duration-300 bg-white border rounded-lg group hover:shadow-lg"
          >
            <div className="flex flex-col h-full p-4">
              <Link to={`/products/${product._id}`}>
                <div className="relative mb-4 overflow-hidden bg-white rounded-lg aspect-square">
                  <img
                    src={product.images?.[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.originalPrice && (
                    <span className="absolute px-2 py-1 text-xs text-white bg-pink-600 rounded top-2 right-2">
                      Save LKR{product.originalPrice - product.price}.00
                    </span>
                  )}
                  {product.stock < 10 && (
                    <span className="absolute px-2 py-1 text-xs text-white bg-orange-500 rounded top-2 left-2">
                      Only {product.stock} left
                    </span>
                  )}
                </div>
              </Link>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-1 text-sm">
                  <StarIcon className="w-4 h-4 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-slate-500">({product.numReviews})</span>
                </div>

                <Link to={`/products/${product._id}`}>
                  <h3 className="font-semibold transition-colors hover:text-primary">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-slate-500">{product.brand}</p>

                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-1 rounded bg-slate-100 text-slate-700">
                    {product.category}
                  </span>
                </div>

                {/* Bottom price + action buttons */}
                <div className="flex items-center justify-between gap-2 pt-2 mt-auto">
                  <div className="flex items-center min-w-0 gap-2">
                    <span className="text-lg font-bold whitespace-nowrap">
                      LKR{product.price}.00
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm line-through text-slate-500 whitespace-nowrap">
                        LKR{product.originalPrice}.00
                      </span>
                    )}
                  </div>

                  <div className="flex items-center flex-shrink-0 gap-2">
                    <button
                      className="inline-flex items-center justify-center text-white rounded-md bg-button h-9 w-9 hover:bg-button-hover"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      aria-label="Add to cart"
                      type="button"
                    >
                      <CartIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`h-9 px-3 rounded-md border ${
                currentPage === i + 1
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
