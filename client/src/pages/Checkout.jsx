import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import api from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, total, clearCart } = useCart();
  const [form, setForm] = useState({ fullName: '', address: '', city: '', state: '', zipCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/orders', {
        products: cart.map((item) => ({ product: item._id, quantity: item.quantity })),
        shippingAddress: form,
        paymentMethod,
        totalAmount: total,
      });
      clearCart();
      navigate('/orders');
    } catch {
      alert('Unable to place order right now');
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          <input required placeholder="Full name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
          <input required placeholder="Address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
          <input required placeholder="City" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
          <input required placeholder="State" value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
          <input required placeholder="ZIP code" value={form.zipCode} onChange={(event) => setForm({ ...form, zipCode: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
          <input required placeholder="Country" value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} className="rounded-full border border-slate-200 px-4 py-3" />
        </div>
        <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-lg font-semibold text-slate-900">Payment method</h2>
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
            <span>Cash on Delivery</span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <input type="radio" name="payment" value="stripe" checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} />
            <span>Stripe</span>
          </label>
        </div>
        <button type="submit" className="rounded-full bg-violet-600 px-4 py-3 font-medium text-white">Place order</button>
      </form>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          {cart.map((item) => (
            <div key={item._id} className="flex justify-between">
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t pt-3 font-semibold text-slate-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <p className="text-sm text-slate-500">Selected payment: <span className="font-semibold text-slate-900">{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Stripe'}</span></p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
