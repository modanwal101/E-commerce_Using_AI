import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, total } = useCart();

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-slate-900">Your cart</h1>
        {cart.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            Your cart is empty. Start with a few premium picks.
          </div>
        ) : (
          cart.map((item) => (
            <div key={item._id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <img src={item.images?.[0] || item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div>
                  <h2 className="font-semibold text-slate-900">{item.name}</h2>
                  <p className="text-sm text-slate-500">${item.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item._id, Number(event.target.value))}
                  className="w-16 rounded-full border border-slate-200 px-3 py-2"
                />
                <button onClick={() => removeFromCart(item._id)} className="text-sm font-medium text-rose-600">Remove</button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
        <div className="mt-6 space-y-3 text-sm text-slate-600">
          <div className="flex justify-between"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between border-t pt-3 font-semibold text-slate-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
        <Link to="/checkout" className="mt-6 block rounded-full bg-violet-600 px-4 py-3 text-center font-medium text-white">Proceed to checkout</Link>
      </div>
    </div>
  );
};

export default Cart;
