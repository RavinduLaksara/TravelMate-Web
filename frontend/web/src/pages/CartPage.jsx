import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateQty,
  clearCart,
} from "../store/slices/cartSlice.js";
import Header from "../components/Header";

export default function CartPage() {
  const { items } = useSelector((s) => s.cart);
  const user = useSelector((s) => s.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const itemsPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = itemsPrice > 75 ? 0 : 10;
  const tax = itemsPrice * 0.08;
  const total = itemsPrice + shipping + tax;

  const handleQtyChange = (productId, nextQty) => {
    const qty = Number(nextQty);
    if (qty <= 0) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(updateQty({ product: productId, qty }));
    }
  };

  const proceedCheckout = () => {
    if (!user) {
      navigate("/auth/login?redirect=/checkout");
    } else {
      navigate("/checkout");
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <div className="max-w-6xl px-4 py-12 mx-auto">
          <div className="py-12 text-center">
            <div className="grid w-16 h-16 mx-auto mb-4 rounded-full bg-slate-200 place-items-center">
              👜
            </div>
            <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
            <p className="mb-6 text-slate-500">
              Discover our exquisite collection of luxury fragrances
            </p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center h-10 px-6 text-white rounded-md bg-button hover:bg-button-hover"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="max-w-6xl px-4 py-8 mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link
          to="/products"
          className="inline-flex items-center text-sm text-slate-600 hover:text-primary"
        >
          <span className="mr-2">←</span>
          Continue Shopping
        </Link>
        <button
          onClick={() => dispatch(clearCart())}
          className="inline-flex items-center px-3 border rounded-md h-9 border-slate-200 hover:bg-slate-100"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((it) => (
            <div
              key={it.product}
              className="flex flex-col gap-4 p-4 bg-white border rounded-lg md:flex-row"
            >
              <div className="w-full overflow-hidden rounded-lg md:w-28 h-28 bg-slate-100">
                {it.image && (
                  <img
                    src={it.image}
                    alt={it.name}
                    className="object-cover w-full h-full"
                  />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{it.name}</h3>
                <p className="text-sm text-slate-500">Premium Fragrance</p>
                <div className="text-sm text-slate-600">
                  LKR {it.price} per item
                </div>
              </div>
              <div className="flex gap-4 md:items-end">
                <div className="flex items-center gap-2">
                  <button
                    className="w-8 h-8 border rounded-md border-slate-200 hover:bg-slate-100"
                    onClick={() => handleQtyChange(it.product, it.qty - 1)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={0}
                    value={it.qty}
                    onChange={(e) =>
                      handleQtyChange(it.product, e.target.value)
                    }
                    className="w-16 text-center border rounded-md h-9 border-slate-200"
                  />
                  <button
                    className="w-8 h-8 border rounded-md border-slate-200 hover:bg-slate-100"
                    onClick={() => handleQtyChange(it.product, it.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">
                    LKR {(it.price * it.qty).toFixed(2)}
                  </span>
                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => dispatch(removeFromCart(it.product))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border rounded-lg h-fit lg:sticky lg:top-4">
          <div className="mb-2 font-semibold">Order Summary</div>
          <div className="flex justify-between mb-1 text-sm">
            <span>Subtotal ({items.length} items)</span>
            <span>LKR {itemsPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-1 text-sm">
            <span>Shipping</span>
            <span>
              {shipping === 0 ? (
                <span className="text-green-600">Free</span>
              ) : (
                `$${shipping.toFixed(2)}`
              )}
            </span>
          </div>
          <div className="flex justify-between mb-3 text-sm">
            <span>Tax</span>
            <span>LKR {tax.toFixed(2)}</span>
          </div>
          <div className="my-3 border-t" />
          <div className="flex justify-between mb-4 text-lg font-bold">
            <span>Total</span>
            <span>LKR {total.toFixed(2)}</span>
          </div>
          <button
            onClick={proceedCheckout}
            className="w-full h-10 text-white rounded-md bg-button hover:bg-button-hover"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
