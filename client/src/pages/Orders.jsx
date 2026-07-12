import { useEffect, useState } from 'react';
import api from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/mine').then((res) => setOrders(res.data)).catch(() => setOrders([]));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900">My orders</h1>
      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No orders yet.</div>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">Order #{order._id.slice(-6)}</p>
                <h2 className="mt-2 text-lg font-semibold text-slate-900">{order.orderStatus}</h2>
              </div>
              <p className="text-xl font-semibold text-slate-900">${order.totalAmount}</p>
            </div>
            <p className="mt-3 text-sm text-slate-500">Shipping to {order.shippingAddress?.city || 'your address'}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
