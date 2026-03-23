/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Heart, 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Truck, 
  Gift, 
  Star, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  ArrowRight,
  Plus,
  Trash2,
  Edit2,
  Settings,
  LayoutDashboard,
  Package,
  LogOut,
  ShoppingCart,
  CreditCard,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  User,
  Info,
  ShieldCheck,
  HelpCircle,
  Phone,
  Send,
  MessageCircle,
  Check,
  Eye,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BrowserRouter, Routes, Route, Link, useSearchParams, useNavigate } from "react-router-dom";
import { Language, translations } from "./translations";

// --- Contexts ---
const LanguageContext = React.createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

const useLanguage = () => React.useContext(LanguageContext);

const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    const value = translations[language][key as keyof typeof translations['en']];
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// --- Types ---
interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  tags: string[];
  stock: number;
  description?: string;
  colors?: string[];
}

interface Order {
  id: string;
  customer: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  zip?: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: string;
  date: string;
  paymentMethod: string;
}

interface SiteConfig {
  announcement: string;
  heroTitle: string;
  heroDescription: string;
  logoUrl?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    twitter?: string;
  };
}

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: string;
  date: string;
}

interface AppUser {
  id: string;
  name: string;
  lastName?: string;
  email: string;
  role: string;
  phone?: string;
  country?: string;
}

interface Ticket {
  id: string;
  userId: string;
  subject: string;
  message: string;
  status: string;
  date: string;
  replies: { role: string; message: string; date: string }[];
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

// --- Components ---

const AuthModal = ({ isOpen, onClose, onLogin, onRegister, onForgotPassword, onResetPassword }: any) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState("login"); // login, register, forgot, reset
  const [formData, setFormData] = useState({ 
    name: "", 
    lastName: "",
    email: "", 
    password: "", 
    confirmPassword: "", 
    newPassword: "",
    phone: "",
    country: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (mode === "login") {
        await onLogin(formData.email, formData.password);
        onClose();
      } else if (mode === "register") {
        if (formData.password !== formData.confirmPassword) throw new Error("Passwords do not match");
        await onRegister({
          name: formData.name,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          country: formData.country
        });
        setSuccess("Account created! You can now login.");
        setMode("login");
      } else if (mode === "forgot") {
        await onForgotPassword(formData.email);
        setSuccess("If an account exists, a recovery email was sent! ✨");
      } else if (mode === "reset") {
        await onResetPassword(formData.email, formData.newPassword);
        setSuccess("Password reset successful! You can now login.");
        setMode("login");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm" />
      <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden">
        <div className="p-8 bg-kawaii-soft-pink/30 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold text-kawaii-charcoal">
            {mode === "login" ? "Welcome Back! 🎀" : mode === "register" ? "Join the Family! ✨" : mode === "forgot" ? "Recover Account 🌸" : "Reset Password"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors"><X size={24} /></button>
        </div>
        <div className="p-10">
          {error && <div className="mb-6 p-4 bg-red-50 text-red-500 rounded-2xl text-sm font-bold border border-red-100">{error}</div>}
          {success && <div className="mb-6 p-4 bg-green-50 text-green-500 rounded-2xl text-sm font-bold border border-green-100">{success}</div>}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "register" && (
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
                <input type="text" placeholder="Last Name" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
              </div>
            )}
            <input type="email" placeholder="Email Address" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
            
            {mode === "register" && (
              <div className="grid grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone Number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
                <input type="text" placeholder="Country" required value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
              </div>
            )}

            {(mode === "login" || mode === "register") && (
              <input type="password" placeholder="Password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
            )}
            
            {mode === "register" && (
              <input type="password" placeholder="Confirm Password" required value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
            )}

            {mode === "reset" && (
              <input type="password" placeholder="New Password" required value={formData.newPassword} onChange={e => setFormData({...formData, newPassword: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
            )}

            <button className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold text-lg shadow-lg shadow-kawaii-accent/20 hover:scale-[1.02] transition-transform">
              {mode === "login" ? "Login" : mode === "register" ? "Register" : "Send Recovery Link"}
            </button>
          </form>

          <div className="mt-8 text-center space-y-3">
            {mode === "login" && (
              <>
                <button onClick={() => setMode("forgot")} className="text-sm text-gray-400 hover:text-kawaii-accent block w-full">Forgot Password?</button>
                <p className="text-sm text-gray-500">Don't have an account? <button onClick={() => setMode("register")} className="text-kawaii-accent font-bold">Sign Up</button></p>
              </>
            )}
            {mode === "register" && (
              <p className="text-sm text-gray-500">Already have an account? <button onClick={() => setMode("login")} className="text-kawaii-accent font-bold">Login</button></p>
            )}
            {(mode === "forgot" || mode === "reset") && (
              <button onClick={() => setMode("login")} className="text-sm text-kawaii-accent font-bold">Back to Login</button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const InvoiceModal = ({ order, isOpen, onClose }: any) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm" />
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-10 bg-kawaii-soft-pink/20 border-b flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-kawaii-accent rounded-2xl flex items-center justify-center text-white font-black italic">S</div>
              <span className="text-xl font-black text-kawaii-charcoal tracking-tighter">Scarlett's</span>
            </div>
            <h2 className="text-3xl font-bold text-kawaii-charcoal">Invoice</h2>
            <p className="text-sm text-gray-400 mt-1">Order #{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-kawaii-charcoal">Date</p>
            <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
            <div className="mt-4">
              <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${order.status === "Delivered" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}>{order.status}</span>
            </div>
          </div>
        </div>

        <div className="p-10 overflow-y-auto space-y-10">
          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Billed To</h4>
              <p className="font-bold text-kawaii-charcoal">{order.customer}</p>
              <p className="text-sm text-gray-500">{order.email}</p>
              <p className="text-sm text-gray-500">{order.address}</p>
              <p className="text-sm text-gray-500">{order.city}, {order.zip}</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Payment Info</h4>
              <p className="text-sm text-gray-600">Method: <span className="font-bold">{order.paymentMethod}</span></p>
              <p className="text-sm text-gray-600">Transaction ID: <span className="font-mono text-[10px]">TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span></p>
            </div>
          </div>

          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</th>
                <th className="text-center py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Qty</th>
                <th className="text-right py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                <th className="text-right py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {order.items.map((item: any, idx: number) => (
                <tr key={idx}>
                  <td className="py-5">
                    <p className="font-bold text-kawaii-charcoal">{item.name}</p>
                    {item.color && <p className="text-[10px] text-kawaii-accent font-bold uppercase">Color: {item.color}</p>}
                  </td>
                  <td className="text-center py-5 text-sm text-gray-600">{item.quantity}</td>
                  <td className="text-right py-5 text-sm text-gray-600">${item.price.toFixed(2)}</td>
                  <td className="text-right py-5 font-bold text-kawaii-charcoal">${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-64 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="font-bold text-kawaii-charcoal">${order.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Shipping</span>
                <span className="font-bold text-kawaii-charcoal">$0.00</span>
              </div>
              <div className="pt-3 border-t flex justify-between items-center">
                <span className="font-bold text-kawaii-charcoal">Total</span>
                <span className="text-2xl font-bold text-kawaii-accent">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-50 text-center">
          <p className="text-xs text-gray-400 italic">Thank you for shopping with Scarlett's Cute Finds! 🎀 Stay Kawaii!</p>
          <button onClick={() => window.print()} className="mt-4 text-[10px] font-bold uppercase tracking-widest text-kawaii-accent hover:underline">Download PDF</button>
        </div>
      </motion.div>
    </div>
  );
};

const CustomerDashboard = ({ user, orders, tickets, onCreateTicket, onLogout }: any) => {
  const [activeTab, setActiveTab] = useState("orders");
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newTicket, setNewTicket] = useState({ subject: "", message: "" });

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    await onCreateTicket({ ...newTicket, userId: user.id });
    setNewTicket({ subject: "", message: "" });
    setIsTicketModalOpen(false);
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-6">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border text-center">
              <div className="w-24 h-24 bg-kawaii-soft-pink rounded-full flex items-center justify-center mx-auto mb-4 text-kawaii-accent">
                <User size={48} />
              </div>
              <h2 className="text-xl font-bold text-kawaii-charcoal">{user.name}</h2>
              <p className="text-sm text-gray-400">{user.email}</p>
              <button onClick={onLogout} className="mt-6 w-full py-3 rounded-full border-2 border-red-100 text-red-400 font-bold text-sm hover:bg-red-50 transition-colors flex items-center justify-center">
                <LogOut size={16} className="mr-2" /> Logout
              </button>
            </div>

            <div className="bg-white p-4 rounded-[2.5rem] shadow-sm border overflow-hidden">
              <button onClick={() => setActiveTab("orders")} className={`w-full flex items-center space-x-4 p-4 rounded-2xl transition-all ${activeTab === "orders" ? "bg-kawaii-soft-pink text-kawaii-accent" : "text-gray-400 hover:bg-gray-50"}`}>
                <Package size={20} />
                <span className="font-bold text-sm">Order History</span>
              </button>
              <button onClick={() => setActiveTab("tickets")} className={`w-full flex items-center space-x-4 p-4 rounded-2xl transition-all ${activeTab === "tickets" ? "bg-kawaii-soft-pink text-kawaii-accent" : "text-gray-400 hover:bg-gray-50"}`}>
                <MessageSquare size={20} />
                <span className="font-bold text-sm">Support Tickets</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            {activeTab === "orders" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-3xl font-bold text-kawaii-charcoal">My Orders</h1>
                {orders.length === 0 ? (
                  <div className="bg-white p-12 rounded-[3rem] border text-center">
                    <ShoppingBag size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400">You haven't placed any orders yet.</p>
                    <Link to="/shop" className="mt-6 inline-block bg-kawaii-accent text-white px-8 py-3 rounded-full font-bold">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {orders.map((order: any) => (
                      <div key={order.id} className="bg-white p-8 rounded-[3rem] shadow-sm border hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order #{order.id}</p>
                            <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider ${order.status === "Delivered" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}>{order.status}</span>
                            <button onClick={() => setSelectedOrder(order)} className="text-kawaii-accent font-bold text-sm hover:underline">View Invoice</button>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
                          {order.items.map((item: any, idx: number) => (
                            <div key={idx} className="flex-shrink-0 bg-gray-50 px-4 py-2 rounded-xl border text-xs font-medium text-gray-600">
                              {item.name} x{item.quantity}
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-6 border-t flex justify-between items-center">
                          <p className="text-sm text-gray-400">Total Amount</p>
                          <p className="text-xl font-bold text-kawaii-accent">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "tickets" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="flex justify-between items-center">
                  <h1 className="text-3xl font-bold text-kawaii-charcoal">Support Tickets</h1>
                  <button onClick={() => setIsTicketModalOpen(true)} className="bg-kawaii-accent text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg shadow-kawaii-accent/20">Create Ticket</button>
                </div>
                {tickets.length === 0 ? (
                  <div className="bg-white p-12 rounded-[3rem] border text-center">
                    <MessageSquare size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400">No support tickets found.</p>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {tickets.map((ticket: any) => (
                      <div key={ticket.id} className="bg-white p-8 rounded-[3rem] shadow-sm border">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold text-lg text-kawaii-charcoal">{ticket.subject}</h3>
                            <p className="text-xs text-gray-400">Ticket #{ticket.id} • {new Date(ticket.date).toLocaleDateString()}</p>
                          </div>
                          <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${ticket.status === "open" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"}`}>{ticket.status}</span>
                        </div>
                        <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-2xl border mb-4">{ticket.message}</p>
                        {ticket.replies.length > 0 && (
                          <div className="space-y-4 mt-6 pt-6 border-t">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Replies</h4>
                            {ticket.replies.map((reply: any, idx: number) => (
                              <div key={idx} className={`p-4 rounded-2xl border ${reply.role === "admin" ? "bg-kawaii-soft-pink/20 border-kawaii-soft-pink ml-8" : "bg-gray-50"}`}>
                                <p className="text-[10px] font-bold text-kawaii-accent uppercase mb-1">{reply.role === "admin" ? "Scarlett Support" : "You"}</p>
                                <p className="text-sm text-gray-600">{reply.message}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Create Ticket Modal */}
      <AnimatePresence>
        {isTicketModalOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsTicketModalOpen(false)} className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10">
              <h2 className="text-2xl font-bold text-kawaii-charcoal mb-6">Create Support Ticket</h2>
              <form onSubmit={handleCreateTicket} className="space-y-5">
                <input type="text" placeholder="Subject" required value={newTicket.subject} onChange={e => setNewTicket({...newTicket, subject: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none" />
                <textarea placeholder="Your message..." required rows={5} value={newTicket.message} onChange={e => setNewTicket({...newTicket, message: e.target.value})} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none resize-none"></textarea>
                <button className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold shadow-lg shadow-kawaii-accent/20">Submit Ticket</button>
              </form>
              <button onClick={() => setIsTicketModalOpen(false)} className="w-full mt-4 text-sm text-gray-400 font-bold">Cancel</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Invoice Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <InvoiceModal order={selectedOrder} isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductDetailModal = ({ product, isOpen, onClose, onAddToCart, onBuyNow }: any) => {
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "");

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[90vh]"
      >
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-sm">
          <X size={24} />
        </button>

        <div className="lg:w-1/2 bg-kawaii-soft-pink/30 flex items-center justify-center p-8">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto max-h-[500px] object-contain rounded-3xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="lg:w-1/2 p-10 overflow-y-auto">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-[10px] font-bold bg-kawaii-soft-pink text-kawaii-accent px-3 py-1 rounded-full uppercase tracking-widest">{product.category}</span>
            {product.tags.map((tag: string) => (
              <span key={tag} className="text-[10px] font-bold bg-kawaii-accent text-white px-3 py-1 rounded-full uppercase tracking-widest">{tag}</span>
            ))}
          </div>

          <h2 className="text-4xl font-bold text-kawaii-charcoal mb-4">{product.name}</h2>
          <p className="text-3xl font-bold text-kawaii-accent mb-6">${product.price.toFixed(2)}</p>
          
          <div className="mb-8">
            <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest mb-3">Description</h4>
            <p className="text-gray-600 leading-relaxed">{product.description || "No description available."}</p>
          </div>

          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest mb-3">Available Colors</h4>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color: string) => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${selectedColor === color ? "border-kawaii-accent bg-kawaii-soft-pink/20 text-kawaii-accent" : "border-gray-100 text-gray-400 hover:border-kawaii-pink"}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-10">
            <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest mb-3">Quantity</h4>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-white flex items-center justify-center hover:bg-kawaii-soft-pink transition-colors shadow-sm"
                >
                  -
                </button>
                <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 rounded-xl bg-white flex items-center justify-center hover:bg-kawaii-soft-pink transition-colors shadow-sm"
                >
                  +
                </button>
              </div>
              <p className={`text-xs font-bold uppercase tracking-wider ${product.stock < 10 ? "text-red-500" : "text-gray-400"}`}>
                {product.stock} units available
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onAddToCart({ ...product, quantity, color: selectedColor })}
              disabled={product.stock === 0}
              className="flex-grow bg-white text-kawaii-charcoal border-2 border-kawaii-accent px-8 py-4 rounded-full font-bold text-lg hover:bg-kawaii-soft-pink transition-all flex items-center justify-center disabled:opacity-50"
            >
              <ShoppingBag size={20} className="mr-2" /> Add to Bag
            </button>
            <button 
              onClick={() => onBuyNow({ ...product, quantity, color: selectedColor })}
              disabled={product.stock === 0}
              className="flex-grow bg-kawaii-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-kawaii-accent/90 transition-all shadow-lg shadow-kawaii-accent/20 flex items-center justify-center disabled:opacity-50"
            >
              Buy It Now <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
          
          <button onClick={onClose} className="w-full mt-6 text-gray-400 font-bold text-sm hover:text-kawaii-accent transition-colors">
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const FloatingContactButton = ({ onSendMessage }: any) => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    await onSendMessage(formData);
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setIsOpen(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[90]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-kawaii-accent p-6 text-white">
              <h3 className="font-bold text-lg">Send us a message! 🎀</h3>
              <p className="text-xs opacity-80">We'll get back to you as soon as possible.</p>
            </div>
            <div className="p-6">
              {isSent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} />
                  </div>
                  <p className="font-bold text-kawaii-charcoal">Message Sent!</p>
                  <p className="text-xs text-gray-400 mt-2">Thank you for reaching out.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm"
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number (Optional)" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm"
                  />
                  <textarea 
                    placeholder="How can we help?" 
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm resize-none"
                  ></textarea>
                  <button className="w-full bg-kawaii-accent text-white py-3 rounded-xl font-bold hover:bg-kawaii-accent/90 transition-colors shadow-lg shadow-kawaii-accent/20">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isOpen ? "bg-kawaii-charcoal text-white" : "bg-kawaii-accent text-white"}`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </button>
    </div>
  );
};

const KawaiiDecorations = () => {
  const characters = [
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=hello-kitty",
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=my-melody",
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=kuromi",
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=cinnamoroll",
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=keroppi",
    "https://api.dicebear.com/7.x/fun-emoji/svg?seed=pompompurin"
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Sparkles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0], 
            scale: [0, 1, 0],
            x: [Math.random() * 100 + "vw", Math.random() * 100 + "vw"],
            y: [Math.random() * 100 + "vh", Math.random() * 100 + "vh"]
          }}
          transition={{ 
            duration: 3 + Math.random() * 4, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          className="absolute text-kawaii-accent"
        >
          <Sparkles size={12 + Math.random() * 12} />
        </motion.div>
      ))}

      {/* Floating Characters (Decorative) */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`char-${i}`}
          initial={{ y: "110vh", x: Math.random() * 100 + "vw" }}
          animate={{ 
            y: "-20vh",
            x: (Math.random() * 100) + "vw",
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 15 + Math.random() * 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
          className="absolute opacity-10 grayscale hover:grayscale-0 transition-all duration-500"
        >
          <img 
            src={characters[i % characters.length]} 
            alt="Kawaii Decoration" 
            className="w-16 h-16 md:w-24 md:h-24 object-contain"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      ))}
    </div>
  );
};

const Navbar = ({ scrolled, isMenuOpen, setIsMenuOpen, cartCount, onOpenCart, user, onOpenAuth, config }: any) => {
  const { t, language, setLanguage } = useLanguage();
  return (
  <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-white py-4"}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center">
        <div className="flex md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-kawaii-charcoal p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="flex-shrink-0 flex items-center">
          <Link to="/" className="font-display flex items-center">
            <span className="text-2xl sm:text-3xl text-kawaii-accent font-bold tracking-tight">
              Scarlett's <span className="text-kawaii-charcoal">Finds</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/shop" className="text-kawaii-charcoal hover:text-kawaii-accent font-medium transition-colors">{t('shop_all')}</Link>
          <Link to="/shop?filter=new" className="text-kawaii-charcoal hover:text-kawaii-accent font-medium transition-colors">{t('new_arrivals')}</Link>
          <Link to="/shop?filter=best-seller" className="text-kawaii-charcoal hover:text-kawaii-accent font-medium transition-colors">{t('best_sellers')}</Link>
          <Link to="/shop?filter=collections" className="text-kawaii-charcoal hover:text-kawaii-accent font-medium transition-colors">{t('collections')}</Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1 mr-2">
            <button 
              onClick={() => setLanguage('en')} 
              className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors ${language === 'en' ? 'bg-kawaii-accent text-white' : 'text-gray-400'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('es')} 
              className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors ${language === 'es' ? 'bg-kawaii-accent text-white' : 'text-gray-400'}`}
            >
              ES
            </button>
          </div>
          <button className="text-kawaii-charcoal hover:text-kawaii-accent transition-colors hidden sm:block">
            <Search size={22} />
          </button>
          <button 
            onClick={user ? undefined : onOpenAuth}
            className="text-kawaii-charcoal hover:text-kawaii-accent transition-colors"
          >
            {user ? (
              <Link to="/dashboard" className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-kawaii-soft-pink border-2 border-kawaii-accent overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} />
                </div>
              </Link>
            ) : (
              <User size={22} />
            )}
          </button>
          <button className="text-kawaii-charcoal hover:text-kawaii-accent transition-colors">
            <Heart size={22} />
          </button>
          <button 
            onClick={onOpenCart}
            className="text-kawaii-charcoal hover:text-kawaii-accent transition-colors relative"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-kawaii-accent text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <Link to="/admin" className="text-kawaii-charcoal hover:text-kawaii-accent transition-colors">
            <Settings size={22} />
          </Link>
        </div>
      </div>
    </div>

    <AnimatePresence>
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t border-kawaii-soft-pink overflow-hidden"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-lg font-medium text-kawaii-charcoal border-b border-kawaii-soft-pink">Shop All</Link>
            <Link to="/shop?filter=new" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-lg font-medium text-kawaii-charcoal border-b border-kawaii-soft-pink">New Arrivals</Link>
            <Link to="/shop?filter=best-seller" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-lg font-medium text-kawaii-charcoal border-b border-kawaii-soft-pink">Best Sellers</Link>
            <Link to="/shop?filter=collections" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-lg font-medium text-kawaii-charcoal">Collections</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </nav>
);

const Footer = ({ config }: { config: SiteConfig }) => {
  const { t } = useLanguage();
  return (
  <footer className="bg-kawaii-charcoal text-white pt-20 pb-10 relative overflow-hidden">
    {/* Decorative Background Element */}
    <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
      <img src="https://api.dicebear.com/7.x/fun-emoji/svg?seed=kawaii-stack" alt="Kawaii Stack" className="w-96 h-96 object-contain" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="lg:col-span-1">
          <Link to="/" className="mb-6 block">
            <span className="font-display text-3xl text-kawaii-pink font-bold tracking-tight">
              Scarlett's <span className="text-white">Finds</span>
            </span>
          </Link>
          <p className="text-gray-400 leading-relaxed mb-8">
            {t('footer_description')}
          </p>
          <div className="flex space-x-4">
            {config?.socialLinks?.instagram && <a href={config.socialLinks.instagram} target="_blank" rel="noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-kawaii-accent transition-colors"><Instagram size={20} /></a>}
            {config?.socialLinks?.facebook && <a href={config.socialLinks.facebook} target="_blank" rel="noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-kawaii-accent transition-colors"><Facebook size={20} /></a>}
            {config?.socialLinks?.twitter && <a href={config.socialLinks.twitter} target="_blank" rel="noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-kawaii-accent transition-colors"><Twitter size={20} /></a>}
            {config?.socialLinks?.tiktok && <a href={config.socialLinks.tiktok} target="_blank" rel="noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-kawaii-accent transition-colors"><MessageCircle size={20} /></a>}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">{t('shop_all')}</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/shop" className="hover:text-kawaii-pink transition-colors">{t('shop_all')}</Link></li>
            <li><Link to="/shop?filter=new" className="hover:text-kawaii-pink transition-colors">{t('new_arrivals')}</Link></li>
            <li><Link to="/shop?filter=best-seller" className="hover:text-kawaii-pink transition-colors">{t('best_sellers')}</Link></li>
            <li><Link to="/shop?filter=collections" className="hover:text-kawaii-pink transition-colors">{t('collections')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">{t('support')}</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/faq" className="hover:text-kawaii-pink transition-colors">{t('faq')}</Link></li>
            <li><Link to="/contact" className="hover:text-kawaii-pink transition-colors">{t('contact_us')}</Link></li>
            <li><Link to="/policies" className="hover:text-kawaii-pink transition-colors">{t('store_policies')}</Link></li>
            <li><Link to="/about" className="hover:text-kawaii-pink transition-colors">{t('about_us')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">{t('stay_connected')}</h4>
          <p className="text-gray-400 mb-6">{t('get_discount')}</p>
          <button className="w-full bg-kawaii-pink text-kawaii-charcoal py-4 rounded-full font-bold hover:bg-white transition-colors">
            {t('sign_up_now')}
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2026 Scarlett's Cute Finds. {t('all_rights_reserved')}</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">{t('privacy_policy')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('terms_of_service')}</a>
        </div>
      </div>
    </div>
  </footer>
);
};

// --- Pages ---

const Home = ({ config }: { config: SiteConfig }) => {
  const { t } = useLanguage();
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-kawaii-soft-pink pt-16 pb-24 lg:pt-32 lg:pb-40">
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 opacity-20 animate-bounce">
          <Sparkles size={48} className="text-kawaii-accent" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20 animate-pulse">
          <Heart size={48} className="text-kawaii-pink" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-white px-4 py-2 rounded-full text-kawaii-accent font-bold text-xs uppercase tracking-widest mb-6 shadow-sm">
                {t('hero_badge')}
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-kawaii-charcoal leading-tight mb-6">
                {config.heroTitle}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                {config.heroDescription}
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/shop?filter=new" className="bg-kawaii-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-kawaii-accent/90 transition-all shadow-lg shadow-kawaii-accent/20 flex items-center justify-center">
                  {t('cta_new')} <ArrowRight size={20} className="ml-2" />
                </Link>
                <Link to="/shop?filter=collections" className="bg-white text-kawaii-charcoal border-2 border-kawaii-pink px-8 py-4 rounded-full font-bold text-lg hover:bg-kawaii-soft-pink transition-all flex items-center justify-center">
                  {t('cta_collections')}
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white bg-white p-8 flex items-center justify-center min-h-[400px]">
                <img 
                  src={config.logoUrl || "https://picsum.photos/seed/kawaii/800/1000"} 
                  alt="Scarlett's Cute Finds Logo" 
                  className="max-w-full h-auto object-contain max-h-[500px]"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-kawaii-pink text-white p-6 rounded-full shadow-xl transform -rotate-12 font-black text-center border-4 border-white z-20">
                <p className="text-xs uppercase">100%</p>
                <p className="text-xl">KAWAII</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white py-12 border-y border-kawaii-soft-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-kawaii-soft-pink p-4 rounded-full mb-4">
                <Truck className="text-kawaii-accent" size={24} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">{t('fast_shipping')}</h3>
              <p className="text-xs text-gray-500 mt-1">{t('free_over_50')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-kawaii-soft-pink p-4 rounded-full mb-4">
                <Gift className="text-kawaii-accent" size={24} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">{t('gift_ready')}</h3>
              <p className="text-xs text-gray-500 mt-1">{t('beautiful_packaging')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-kawaii-soft-pink p-4 rounded-full mb-4">
                <Star className="text-kawaii-accent" size={24} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">{t('authentic')}</h3>
              <p className="text-xs text-gray-500 mt-1">{t('quality_checked')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-kawaii-soft-pink p-4 rounded-full mb-4">
                <Heart className="text-kawaii-accent" size={24} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">{t('customer_love')}</h3>
              <p className="text-xs text-gray-500 mt-1">{t('small_business_heart')}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const Shop = ({ products, onAddToCart, onBuyNow }: { products: Product[], onAddToCart: (p: Product) => void, onBuyNow: (p: Product) => void }) => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const filteredProducts = products.filter(p => {
    if (!filter) return true;
    if (filter === "new") return p.tags.includes("new");
    if (filter === "best-seller") return p.tags.includes("best-seller");
    if (filter === "collections") return true; // Show all for now
    return p.category === filter;
  });

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-kawaii-charcoal mb-4 capitalize">
            {filter ? filter.replace("-", " ") : t('shop_all_products')}
          </h1>
          <p className="text-gray-500">{t('showing_items').replace('{count}', filteredProducts.length.toString())}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-kawaii-soft-pink mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${product.stock === 0 ? "grayscale opacity-50" : ""}`}
                  referrerPolicy="no-referrer"
                />
                {product.tags.includes("new") && (
                  <span className="absolute top-4 left-4 bg-kawaii-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">{t('new_tag')}</span>
                )}
                {product.stock === 0 && (
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-kawaii-charcoal/80 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">{t('out_of_stock')}</span>
                )}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    product.stock > 0 && onAddToCart(product);
                  }}
                  disabled={product.stock === 0}
                  className={`absolute bottom-4 right-4 p-3 rounded-full shadow-lg transition-colors ${product.stock > 0 ? "bg-white text-kawaii-charcoal hover:text-kawaii-accent" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
              <h3 className="font-bold text-lg text-kawaii-charcoal mb-1">{product.name}</h3>
              <div className="flex justify-between items-center">
                <p className="text-kawaii-accent font-bold">${product.price.toFixed(2)}</p>
                <p className={`text-[10px] font-medium uppercase tracking-wider ${product.stock < 5 ? "text-red-500" : "text-gray-400"}`}>
                  {t('in_stock').replace('{count}', product.stock.toString())}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal 
            product={selectedProduct}
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={(p: any) => {
              onAddToCart(p);
              setSelectedProduct(null);
            }}
            onBuyNow={(p: any) => {
              onBuyNow(p);
              setSelectedProduct(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const CartModal = ({ isOpen, onClose, cart, onUpdateQuantity, onRemove, onCheckout, user }: any) => {
  const { t } = useLanguage();
  const [step, setStep] = useState("cart"); // cart, shipping, payment, success
  const [paymentMethod, setPaymentMethod] = useState("paypal");
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ 
    name: user?.name || "", 
    email: user?.email || "", 
    phone: "", 
    address: "", 
    city: "", 
    zip: "" 
  });

  const total = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  const handleGoToPayment = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.address || !customerInfo.city || !customerInfo.zip) {
      alert("Please fill in all required shipping details!");
      return;
    }
    setStep("payment");
  };

  const handleCompletePayment = async () => {
    setIsProcessing(true);
    // Simulate payment gateway delay
    setTimeout(async () => {
      await onCheckout({
        userId: user?.id,
        customer: customerInfo.name,
        email: customerInfo.email,
        phone: customerInfo.phone,
        address: customerInfo.address,
        city: customerInfo.city,
        zip: customerInfo.zip,
        items: cart.map((i: any) => ({ name: i.name, quantity: i.quantity, price: i.price, color: i.color })),
        total,
        paymentMethod: paymentMethod === "paypal" ? "PayPal" : "Clover"
      });
      setIsProcessing(false);
      setStep("success");
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b flex justify-between items-center bg-kawaii-soft-pink/30">
          <h2 className="text-2xl font-bold text-kawaii-charcoal">
            {step === "cart" ? "Your Shopping Bag" : step === "shipping" ? "Shipping Details" : step === "payment" ? "Secure Payment" : "Order Confirmed!"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {step === "cart" && (
            <>
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Your bag is empty!</p>
                  <button onClick={onClose} className="mt-4 text-kawaii-accent font-bold">Start Shopping</button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item: any) => (
                    <div key={item.id} className="flex space-x-4">
                      <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" />
                      <div className="flex-grow">
                        <h4 className="font-bold text-kawaii-charcoal">{item.name}</h4>
                        {item.color && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Color: {item.color}</p>}
                        <p className="text-kawaii-accent font-bold">${item.price.toFixed(2)}</p>
                        <div className="flex items-center space-x-3 mt-2">
                          <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-6 h-6 rounded-full border flex items-center justify-center hover:bg-gray-50">-</button>
                          <span className="text-sm font-bold">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-6 h-6 rounded-full border flex items-center justify-center hover:bg-gray-50">+</button>
                          <button onClick={() => onRemove(item.id)} className="ml-auto text-red-400 hover:text-red-600">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "shipping" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                    placeholder="Scarlett Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                    placeholder="hello@kawaii.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                  placeholder="+1 555-0000"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Shipping Address</label>
                <input 
                  type="text" 
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                  placeholder="123 Cute St"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">City</label>
                  <input 
                    type="text" 
                    value={customerInfo.city}
                    onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                    placeholder="Sanrio City"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Zip Code</label>
                  <input 
                    type="text" 
                    value={customerInfo.zip}
                    onChange={(e) => setCustomerInfo({...customerInfo, zip: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none text-sm" 
                    placeholder="12345"
                  />
                </div>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="space-y-6">
              <div className="bg-kawaii-soft-pink/20 p-4 rounded-2xl border border-kawaii-soft-pink">
                <p className="text-xs text-gray-500 mb-1">Shipping to:</p>
                <p className="text-sm font-bold text-kawaii-charcoal">{customerInfo.name}</p>
                <p className="text-xs text-gray-500">{customerInfo.address}, {customerInfo.city} {customerInfo.zip}</p>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setPaymentMethod("paypal")}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center transition-all ${paymentMethod === "paypal" ? "border-kawaii-accent bg-kawaii-soft-pink/20" : "border-gray-100"}`}
                  >
                    <div className="w-12 h-12 bg-[#003087] rounded-full flex items-center justify-center mb-2 shadow-md">
                      <span className="text-white font-black text-sm italic">PP</span>
                    </div>
                    <span className="text-xs font-bold">PayPal</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod("clover")}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center transition-all ${paymentMethod === "clover" ? "border-kawaii-accent bg-kawaii-soft-pink/20" : "border-gray-100"}`}
                  >
                    <div className="w-12 h-12 bg-[#00a651] rounded-full flex items-center justify-center mb-2 shadow-md">
                      <CreditCard size={24} className="text-white" />
                    </div>
                    <span className="text-xs font-bold">Clover</span>
                  </button>
                </div>
              </div>

              {paymentMethod === "clover" ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Card Details</span>
                    <div className="flex space-x-1">
                      <div className="w-6 h-4 bg-blue-600 rounded-sm"></div>
                      <div className="w-6 h-4 bg-red-500 rounded-sm"></div>
                    </div>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border bg-white focus:border-kawaii-accent focus:outline-none text-sm" 
                      placeholder="Card Number"
                      defaultValue="4242 4242 4242 4242"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border bg-white focus:border-kawaii-accent focus:outline-none text-sm" 
                      placeholder="MM / YY"
                      defaultValue="12 / 28"
                    />
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border bg-white focus:border-kawaii-accent focus:outline-none text-sm" 
                      placeholder="CVC"
                      defaultValue="123"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 text-center italic">Secure payment powered by Clover</p>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 bg-[#003087]/5 rounded-3xl border border-[#003087]/10 flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-[#003087] rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <span className="text-white font-black text-xl italic">PP</span>
                  </div>
                  <h4 className="font-bold text-[#003087] mb-1">PayPal Checkout</h4>
                  <p className="text-xs text-gray-500">You will be redirected to PayPal to complete your purchase securely.</p>
                </motion.div>
              )}
            </div>
          )}

          {step === "success" && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Yay! Order Placed</h3>
              <p className="text-gray-500 mb-8">We've sent a confirmation email to {customerInfo.email}. Your cute finds are on their way!</p>
              <button 
                onClick={onClose}
                className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold"
              >
                Back to Shop
              </button>
            </div>
          )}
        </div>

        {step !== "success" && cart.length > 0 && (
          <div className="p-6 bg-gray-50 border-t">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-500 font-medium">Total Amount</span>
              <span className="text-2xl font-bold text-kawaii-accent">${total.toFixed(2)}</span>
            </div>
            {step === "cart" ? (
              <button 
                onClick={() => setStep("shipping")}
                className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold text-lg shadow-lg shadow-kawaii-accent/20 flex items-center justify-center"
              >
                Checkout Now <ArrowRight size={20} className="ml-2" />
              </button>
            ) : step === "shipping" ? (
              <button 
                onClick={handleGoToPayment}
                className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold text-lg shadow-lg shadow-kawaii-accent/20 flex items-center justify-center"
              >
                Continue to Payment <ArrowRight size={20} className="ml-2" />
              </button>
            ) : (
              <button 
                onClick={handleCompletePayment}
                disabled={isProcessing}
                className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold text-lg shadow-lg shadow-kawaii-accent/20 flex items-center justify-center disabled:opacity-50"
              >
                {isProcessing ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Processing...
                  </div>
                ) : `Pay $${total.toFixed(2)} with ${paymentMethod === "paypal" ? "PayPal" : "Clover"}`}
              </button>
            )}
            {step !== "cart" && (
              <button 
                onClick={() => setStep(step === "shipping" ? "cart" : "shipping")} 
                className="w-full mt-4 text-gray-400 font-medium text-sm"
              >
                Back to {step === "shipping" ? "Bag" : "Shipping"}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

// --- Support Page Components ---

const FAQ = () => (
  <div className="py-20 bg-white min-h-screen">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-kawaii-charcoal mb-12 text-center">Frequently Asked Questions</h1>
      <div className="space-y-8">
        {[
          { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. International shipping can take 10-14 business days." },
          { q: "Do you offer returns?", a: "Yes! We offer free returns within 30 days of purchase for unused items in original packaging." },
          { q: "Are your products authentic?", a: "Absolutely. We source all our items directly from authorized distributors and creators." },
          { q: "Can I track my order?", a: "Yes, you'll receive a tracking number via email as soon as your order ships." }
        ].map((item, i) => (
          <div key={i} className="bg-kawaii-soft-pink/30 p-6 rounded-3xl border border-kawaii-soft-pink">
            <h3 className="font-bold text-lg text-kawaii-charcoal mb-2 flex items-center">
              <HelpCircle className="mr-2 text-kawaii-accent" size={20} /> {item.q}
            </h3>
            <p className="text-gray-600 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    setSent(true);
  };

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl font-bold text-kawaii-charcoal mb-6">Get in Touch</h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Have a question about an order or just want to say hi? We'd love to hear from you! Our team typically responds within 24 hours.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-kawaii-soft-pink p-3 rounded-2xl text-kawaii-accent">
                  <Mail size={20} />
                </div>
                <span className="text-gray-600">hello@scarlettfinds.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-kawaii-soft-pink p-3 rounded-2xl text-kawaii-accent">
                  <Instagram size={20} />
                </div>
                <span className="text-gray-600">@scarlettscutefinds</span>
              </div>
            </div>
          </div>
          <div className="bg-kawaii-soft-pink/20 p-8 rounded-[2.5rem] border border-kawaii-soft-pink">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 size={48} className="mx-auto text-green-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you soon.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-kawaii-accent font-bold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Email</label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Phone</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border focus:border-kawaii-accent focus:outline-none"
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold flex items-center justify-center">
                  Send Message <Send size={18} className="ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Policies = () => (
  <div className="py-20 bg-white min-h-screen">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-kawaii-charcoal mb-12">Store Policies</h1>
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center"><Truck className="mr-3 text-kawaii-accent" /> Shipping Policy</h2>
          <p className="text-gray-600 leading-relaxed">
            We ship worldwide! Orders are processed within 1-2 business days. Once shipped, you'll receive a tracking number. Free standard shipping is available on all orders over $50.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center"><ShieldCheck className="mr-3 text-kawaii-accent" /> Returns & Refunds</h2>
          <p className="text-gray-600 leading-relaxed">
            If you're not 100% happy with your purchase, you can return it within 30 days. Items must be in their original, unopened packaging. Refunds are processed within 5 business days of receiving the return.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center"><Info className="mr-3 text-kawaii-accent" /> Privacy Policy</h2>
          <p className="text-gray-600 leading-relaxed">
            Your privacy is important to us. We only collect the information necessary to process your orders and provide a great shopping experience. We never sell your data to third parties.
          </p>
        </section>
      </div>
    </div>
  </div>
);

const AboutUs = () => (
  <div className="py-20 bg-white min-h-screen">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-kawaii-charcoal mb-6">About Scarlett's Cute Finds</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">Spreading joy through adorable accessories and curated kawaii culture since 2024.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="rounded-[3rem] overflow-hidden shadow-xl">
          <img src="https://picsum.photos/seed/about/800/800" alt="About Us" className="w-full h-auto" referrerPolicy="no-referrer" />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-kawaii-charcoal">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            What started as a small passion project has grown into a community of cute-lovers. Scarlett's Cute Finds was born from a simple idea: that small, adorable things can bring big smiles to everyday life.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We hand-pick every item in our shop, ensuring they meet our high standards for quality and "cuteness factor." From stationery to plushies, every find is a little piece of joy.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const ContactBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setIsOpen(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-80 bg-white rounded-3xl shadow-2xl border border-kawaii-soft-pink overflow-hidden"
          >
            <div className="bg-kawaii-accent p-4 text-white flex justify-between items-center">
              <h3 className="font-bold">Chat with us!</h3>
              <button onClick={() => setIsOpen(false)}><X size={18} /></button>
            </div>
            <div className="p-4">
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={32} className="mx-auto text-green-500 mb-2" />
                  <p className="text-sm font-bold">Message Sent!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input 
                    required
                    placeholder="Name"
                    className="w-full px-3 py-2 text-sm rounded-xl border focus:border-kawaii-accent focus:outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  <input 
                    required
                    type="email"
                    placeholder="Email"
                    className="w-full px-3 py-2 text-sm rounded-xl border focus:border-kawaii-accent focus:outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  <input 
                    placeholder="Phone (optional)"
                    className="w-full px-3 py-2 text-sm rounded-xl border focus:border-kawaii-accent focus:outline-none"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                  <textarea 
                    required
                    placeholder="How can we help?"
                    rows={3}
                    className="w-full px-3 py-2 text-sm rounded-xl border focus:border-kawaii-accent focus:outline-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                  <button type="submit" className="w-full bg-kawaii-accent text-white py-2 rounded-xl font-bold text-sm">Send</button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-kawaii-accent text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
      >
        <MessageSquare size={24} />
      </button>
    </div>
  );
};

const OrderDetailsModal = ({ order, isOpen, onClose }: any) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-8 border-b bg-kawaii-soft-pink/30 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-kawaii-charcoal">Order Details</h2>
            <p className="text-xs font-mono text-gray-400 mt-1">Order #{order.id.slice(-8)}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-10 overflow-y-auto space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Customer Information</h4>
              <p className="font-bold text-kawaii-charcoal">{order.customer}</p>
              <p className="text-sm text-gray-500">{order.email}</p>
              <p className="text-sm text-gray-500">{order.phone || "No phone provided"}</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Shipping Address</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {order.address}<br />
                {order.city}, {order.zip}<br />
                United States
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Order Items</h4>
            <div className="space-y-4">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <p className="font-bold text-kawaii-charcoal">{item.name}</p>
                    {item.color && <p className="text-[10px] text-kawaii-accent font-bold uppercase tracking-widest">Color: {item.color}</p>}
                    <p className="text-xs text-gray-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                  </div>
                  <p className="font-bold text-kawaii-charcoal">${(item.quantity * item.price).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t flex justify-between items-center">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Payment Method</h4>
              <div className="flex items-center space-x-2">
                <CreditCard size={14} className="text-kawaii-accent" />
                <span className="text-sm font-bold text-kawaii-charcoal">{order.paymentMethod}</span>
              </div>
            </div>
            <div className="text-right">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Total Amount</h4>
              <p className="text-3xl font-bold text-kawaii-accent">${order.total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Admin = ({ products, config, orders, messages, users, tickets, onUpdateProduct, onDeleteProduct, onAddProduct, onUpdateConfig, onUpdateOrderStatus, onUpdateMessageStatus, onUpdateTicketStatus, onReplyTicket }: any) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [newProduct, setNewProduct] = useState<any>({ name: "", price: 0, category: "hello-kitty", image: "", tags: [], stock: 0, description: "", colors: [] });
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [ticketReply, setTicketReply] = useState("");

  const totalRevenue = orders.reduce((sum: number, o: any) => sum + o.total, 0);
  const pendingOrders = orders.filter((o: any) => o.status === "Pending").length;
  const lowStockProducts = products.filter((p: any) => p.stock < 10).length;
  const unreadMessages = messages.filter((m: any) => m.status === "unread").length;
  const openTickets = tickets.filter((t: any) => t.status === "open").length;

  const handleReplyTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketReply.trim() || !selectedTicket) return;
    onReplyTicket(selectedTicket.id, ticketReply);
    setTicketReply("");
    setSelectedTicket(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar */}
      <div className="w-72 bg-kawaii-charcoal text-white p-8 flex flex-col shadow-2xl z-20">
        <div className="mb-12 flex items-center space-x-3">
          <div className="w-12 h-12 bg-kawaii-pink rounded-2xl flex items-center justify-center shadow-lg shadow-kawaii-pink/20">
            <Settings className="text-kawaii-charcoal" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-display font-bold text-white">Admin Panel</h2>
            <p className="text-[10px] text-kawaii-pink font-bold uppercase tracking-widest">Scarlett's Finds</p>
          </div>
        </div>

        <div className="mb-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-kawaii-accent border-2 border-white/20 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Scarlett" alt="Admin" />
          </div>
          <div>
            <p className="text-sm font-bold">Scarlett Admin</p>
            <p className="text-[10px] text-gray-400">Super User</p>
          </div>
        </div>

        <nav className="space-y-2 flex-grow">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "dashboard" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-bold text-sm">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "orders" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <ClipboardList size={20} />
            <span className="font-bold text-sm">Orders</span>
            {pendingOrders > 0 && <span className="ml-auto bg-kawaii-pink text-kawaii-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full">{pendingOrders}</span>}
          </button>
          <button 
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "products" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <Package size={20} />
            <span className="font-bold text-sm">Inventory</span>
          </button>
          <button 
            onClick={() => setActiveTab("messages")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "messages" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <MessageSquare size={20} />
            <span className="font-bold text-sm">Messages</span>
            {unreadMessages > 0 && <span className="ml-auto bg-kawaii-pink text-kawaii-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadMessages}</span>}
          </button>
          <button 
            onClick={() => setActiveTab("tickets")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "tickets" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <HelpCircle size={20} />
            <span className="font-bold text-sm">Tickets</span>
            {openTickets > 0 && <span className="ml-auto bg-kawaii-pink text-kawaii-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full">{openTickets}</span>}
          </button>
          <button 
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "users" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <User size={20} />
            <span className="font-bold text-sm">Customers</span>
          </button>
          <button 
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === "settings" ? "bg-kawaii-accent text-white shadow-lg shadow-kawaii-accent/30" : "hover:bg-white/5 text-gray-400 hover:text-white"}`}
          >
            <Settings size={20} />
            <span className="font-bold text-sm">Site Settings</span>
          </button>
        </nav>
        <div className="pt-8 border-t border-white/5">
          <Link to="/" className="flex items-center space-x-3 px-4 py-3 text-gray-500 hover:text-white transition-colors">
            <LogOut size={20} />
            <span className="font-bold text-sm">View Site</span>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow p-12 overflow-y-auto">
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-between items-end mb-10">
              <div>
                <h1 className="text-4xl font-bold text-kawaii-charcoal mb-2">Welcome back, Scarlett!</h1>
                <p className="text-gray-400 font-medium">Here's what's happening with your shop today.</p>
              </div>
              <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-gray-600">Store is Live</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-b-8 border-kawaii-accent hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-kawaii-soft-pink p-4 rounded-2xl text-kawaii-accent">
                    <TrendingUp size={28} />
                  </div>
                  <span className="bg-green-100 text-green-600 text-[10px] font-bold px-2 py-1 rounded-full">+12.5%</span>
                </div>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-kawaii-charcoal">${totalRevenue.toFixed(2)}</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-b-8 border-blue-400 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-500">
                    <ClipboardList size={28} />
                  </div>
                </div>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-kawaii-charcoal">{orders.length}</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-b-8 border-orange-400 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-orange-50 p-4 rounded-2xl text-orange-500">
                    <AlertCircle size={28} />
                  </div>
                </div>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Low Stock</p>
                <p className="text-3xl font-bold text-kawaii-charcoal">{lowStockProducts}</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-b-8 border-green-400 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-green-50 p-4 rounded-2xl text-green-500">
                    <HelpCircle size={28} />
                  </div>
                </div>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Open Tickets</p>
                <p className="text-3xl font-bold text-kawaii-charcoal">{openTickets}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="bg-white p-10 rounded-[3rem] shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-kawaii-charcoal">Recent Orders</h3>
                  <button onClick={() => setActiveTab("orders")} className="text-kawaii-accent font-bold text-sm hover:underline">View All</button>
                </div>
                <div className="space-y-5">
                  {orders.slice(0, 5).map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-3xl hover:bg-kawaii-soft-pink/20 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-white border flex items-center justify-center text-kawaii-accent font-bold text-xs shadow-sm">
                          {order.customer.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-kawaii-charcoal">{order.customer}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm text-kawaii-charcoal">${order.total.toFixed(2)}</p>
                        <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          order.status === "Delivered" ? "bg-green-100 text-green-600" : 
                          order.status === "Shipped" ? "bg-blue-100 text-blue-600" : 
                          "bg-yellow-100 text-yellow-600"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-10 rounded-[3rem] shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-kawaii-charcoal">Inventory Alerts</h3>
                  <button onClick={() => setActiveTab("products")} className="text-kawaii-accent font-bold text-sm hover:underline">Manage</button>
                </div>
                <div className="space-y-5">
                  {products.filter((p: any) => p.stock < 10).slice(0, 5).map((p: any) => (
                    <div key={p.id} className="flex items-center space-x-5 p-5 bg-red-50/50 rounded-3xl border border-red-100">
                      <img src={p.image} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                      <div className="flex-grow">
                        <p className="font-bold text-sm text-kawaii-charcoal">{p.name}</p>
                        <div className="flex items-center mt-1">
                          <div className="w-full bg-gray-200 h-1.5 rounded-full mr-3">
                            <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${(p.stock / 20) * 100}%` }}></div>
                          </div>
                          <p className="text-[10px] text-red-500 font-bold whitespace-nowrap">{p.stock} left</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onUpdateProduct(p.id, { stock: p.stock + 20 })}
                        className="bg-white text-kawaii-accent border border-kawaii-accent/20 px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-kawaii-accent hover:text-white transition-all"
                      >
                        Restock
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-bold text-kawaii-charcoal mb-8">Order Management</h1>
            <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden border">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b">
                  <tr>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Order ID</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Customer</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Total</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Status</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Payment</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {orders.map((o: any) => (
                    <tr key={o.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 font-mono text-[10px] text-gray-400">#{o.id.slice(-6)}</td>
                      <td className="px-8 py-6">
                        <p className="font-bold text-sm text-kawaii-charcoal">{o.customer}</p>
                        <p className="text-[10px] text-gray-400">{o.email}</p>
                      </td>
                      <td className="px-8 py-6 font-bold text-kawaii-accent">${o.total.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                          o.status === "Delivered" ? "bg-green-100 text-green-600" : 
                          o.status === "Shipped" ? "bg-blue-100 text-blue-600" : 
                          o.status === "Cancelled" ? "bg-red-100 text-red-600" :
                          "bg-yellow-100 text-yellow-600"
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-2">
                          <CreditCard size={14} className="text-gray-400" />
                          <span className="text-[10px] font-bold text-gray-500">{o.paymentMethod}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right flex items-center justify-end space-x-3">
                        <button 
                          onClick={() => setSelectedOrder(o)}
                          className="p-2 text-gray-400 hover:text-kawaii-accent hover:bg-kawaii-soft-pink/30 rounded-xl transition-all"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        <select 
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                          className="text-[10px] font-bold border-2 border-gray-100 rounded-xl px-3 py-2 focus:outline-none focus:border-kawaii-accent bg-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <AnimatePresence>
              {selectedOrder && (
                <OrderDetailsModal 
                  order={selectedOrder}
                  isOpen={!!selectedOrder}
                  onClose={() => setSelectedOrder(null)}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {activeTab === "products" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-kawaii-charcoal">Inventory Control</h1>
                <p className="text-gray-400 font-medium mt-1">Manage your adorable products and stock levels.</p>
              </div>
              <button 
                onClick={() => setActiveTab("add-product")}
                className="bg-kawaii-accent text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-kawaii-accent/20 flex items-center hover:scale-105 transition-transform"
              >
                <Plus size={20} className="mr-2" /> Add New Product
              </button>
            </div>
            <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden border">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b">
                  <tr>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Product</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Price</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Stock Status</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Category</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {products.map((p: any) => (
                    <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 flex items-center space-x-5">
                        <div className="relative">
                          <img src={p.image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                          {p.stock === 0 && <div className="absolute inset-0 bg-kawaii-charcoal/40 rounded-2xl flex items-center justify-center"><X size={16} className="text-white" /></div>}
                        </div>
                        <span className="font-bold text-kawaii-charcoal">{p.name}</span>
                      </td>
                      <td className="px-8 py-6 font-bold text-kawaii-accent">${p.price.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center justify-between w-32">
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${p.stock < 10 ? "text-red-500" : "text-gray-400"}`}>
                              {p.stock} units
                            </span>
                            <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${p.stock > 10 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                              {p.stock > 10 ? "Healthy" : "Low"}
                            </span>
                          </div>
                          <div className="w-32 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${p.stock < 10 ? "bg-red-500" : "bg-kawaii-accent"}`} 
                              style={{ width: `${Math.min(100, (p.stock / 50) * 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[10px] font-bold bg-kawaii-soft-pink text-kawaii-accent px-3 py-1 rounded-full uppercase tracking-wider">{p.category}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => setEditingProduct(p)}
                            className="p-3 text-blue-500 hover:bg-blue-50 rounded-2xl transition-colors"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-3 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === "tickets" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-bold text-kawaii-charcoal mb-8">Support Tickets</h1>
            <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden border">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b">
                  <tr>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Subject</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">User</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Status</th>
                    <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {tickets.map((t: any) => (
                    <tr key={t.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="font-bold text-sm text-kawaii-charcoal">{t.subject}</p>
                        <p className="text-[10px] text-gray-400">{new Date(t.date).toLocaleDateString()}</p>
                      </td>
                      <td className="px-8 py-6 text-sm text-gray-500">{t.userId}</td>
                      <td className="px-8 py-6">
                        <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${t.status === "open" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"}`}>{t.status}</span>
                      </td>
                      <td className="px-8 py-6 text-right space-x-3">
                        <button onClick={() => setSelectedTicket(t)} className="p-2 text-kawaii-accent hover:bg-kawaii-soft-pink/30 rounded-xl transition-all"><MessageSquare size={18} /></button>
                        <select value={t.status} onChange={(e) => onUpdateTicketStatus(t.id, e.target.value)} className="text-[10px] font-bold border-2 border-gray-100 rounded-xl px-3 py-2 focus:outline-none focus:border-kawaii-accent bg-white">
                          <option value="open">Open</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <AnimatePresence>
              {selectedTicket && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedTicket(null)} className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm" />
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-10 max-h-[90vh] overflow-y-auto">
                    <h2 className="text-2xl font-bold text-kawaii-charcoal mb-2">{selectedTicket.subject}</h2>
                    <p className="text-sm text-gray-400 mb-6">Ticket #{selectedTicket.id}</p>
                    
                    <div className="space-y-6 mb-8">
                      <div className="p-4 bg-gray-50 rounded-2xl border">
                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">User Message</p>
                        <p className="text-sm text-gray-600">{selectedTicket.message}</p>
                      </div>
                      {selectedTicket.replies.map((reply: any, idx: number) => (
                        <div key={idx} className={`p-4 rounded-2xl border ${reply.role === "admin" ? "bg-kawaii-soft-pink/20 border-kawaii-soft-pink" : "bg-gray-50"}`}>
                          <p className="text-[10px] font-bold text-kawaii-accent uppercase mb-1">{reply.role === "admin" ? "Support Team" : "User"}</p>
                          <p className="text-sm text-gray-600">{reply.message}</p>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleReplyTicket} className="space-y-4">
                      <textarea placeholder="Type your reply..." required rows={4} value={ticketReply} onChange={e => setTicketReply(e.target.value)} className="w-full px-5 py-4 rounded-2xl border focus:border-kawaii-accent focus:outline-none resize-none"></textarea>
                      <button className="w-full bg-kawaii-accent text-white py-4 rounded-full font-bold shadow-lg shadow-kawaii-accent/20">Send Reply</button>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-bold text-kawaii-charcoal mb-8">Customer Directory</h1>
            <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden border">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 border-b">
                    <tr>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Customer</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Email</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Contact</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Country</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400">Role</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-gray-400 text-right">ID</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {users.map((u: any) => (
                      <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-kawaii-soft-pink overflow-hidden border">
                              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt={u.name} />
                            </div>
                            <div>
                              <p className="font-bold text-sm text-kawaii-charcoal">{u.name} {u.lastName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-sm text-gray-500">{u.email}</td>
                        <td className="px-8 py-6 text-sm text-gray-500">{u.phone || "N/A"}</td>
                        <td className="px-8 py-6 text-sm text-gray-500">{u.country || "N/A"}</td>
                        <td className="px-8 py-6">
                          <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${u.role === "admin" ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"}`}>{u.role}</span>
                        </td>
                        <td className="px-8 py-6 text-right font-mono text-[10px] text-gray-400">{u.id}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "messages" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-bold text-kawaii-charcoal mb-8">Customer Messages</h1>
            <div className="grid grid-cols-1 gap-6">
              {messages.length === 0 ? (
                <div className="bg-white p-20 rounded-[3rem] text-center border">
                  <MessageSquare size={48} className="mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-400 font-bold">No messages yet!</p>
                </div>
              ) : (
                messages.map((msg: any) => (
                  <div key={msg.id} className={`bg-white p-8 rounded-[2.5rem] shadow-sm border-l-8 transition-all hover:shadow-md ${msg.status === "unread" ? "border-kawaii-accent" : "border-gray-200 opacity-75"}`}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-full bg-kawaii-soft-pink overflow-hidden border-2 border-white shadow-sm">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.name}`} alt={msg.name} />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-kawaii-charcoal">{msg.name}</h4>
                          <div className="flex items-center space-x-3 text-xs text-gray-400 font-medium">
                            <span className="flex items-center"><Mail size={12} className="mr-1" /> {msg.email}</span>
                            {msg.phone && <span className="flex items-center"><Phone size={12} className="mr-1" /> {msg.phone}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-400 font-bold mb-2">{new Date(msg.date).toLocaleString()}</p>
                        <select 
                          value={msg.status}
                          onChange={(e) => onUpdateMessageStatus(msg.id, e.target.value)}
                          className="text-[10px] font-bold border rounded-xl px-3 py-1.5 focus:outline-none focus:border-kawaii-accent"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                      <p className="text-gray-600 leading-relaxed italic">"{msg.message}"</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {(activeTab === "add-product" || editingProduct) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-kawaii-charcoal/60 backdrop-blur-sm" onClick={() => { setActiveTab("products"); setEditingProduct(null); }}></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b bg-kawaii-soft-pink/30 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-kawaii-charcoal">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                <button onClick={() => { setActiveTab("products"); setEditingProduct(null); }} className="p-2 hover:bg-white rounded-full transition-colors"><X size={24} /></button>
              </div>
              <div className="p-10 space-y-6 max-h-[70vh] overflow-y-auto">
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-600">Product Name</label>
                  <input 
                    type="text" 
                    value={editingProduct ? editingProduct.name : newProduct.name}
                    onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, name: e.target.value}) : setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                  />
                </div>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-600">Price ($)</label>
                    <input 
                      type="number" 
                      value={editingProduct ? editingProduct.price : newProduct.price}
                      onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, price: parseFloat(e.target.value)}) : setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                      className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-600">Stock Units</label>
                    <input 
                      type="number" 
                      value={editingProduct ? editingProduct.stock : newProduct.stock}
                      onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, stock: parseInt(e.target.value)}) : setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                      className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-600">Category</label>
                    <select 
                      value={editingProduct ? editingProduct.category : newProduct.category}
                      onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, category: e.target.value}) : setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors bg-white"
                    >
                      <option value="hello-kitty">Hello Kitty</option>
                      <option value="my-melody">My Melody</option>
                      <option value="kuromi">Kuromi</option>
                      <option value="scoops">Scoops</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-600">Product Image</label>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <input 
                        type="text" 
                        placeholder="Image URL"
                        value={editingProduct ? editingProduct.image : newProduct.image}
                        onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, image: e.target.value}) : setNewProduct({...newProduct, image: e.target.value})}
                        className="flex-grow px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                      />
                      <div className="relative">
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const base64 = reader.result as string;
                                if (editingProduct) {
                                  setEditingProduct({...editingProduct, image: base64});
                                } else {
                                  setNewProduct({...newProduct, image: base64});
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden" 
                          id="product-image-upload"
                        />
                        <label 
                          htmlFor="product-image-upload"
                          className="bg-kawaii-soft-pink text-kawaii-accent px-6 py-4 rounded-2xl font-bold cursor-pointer hover:bg-kawaii-pink transition-colors flex items-center"
                        >
                          <Plus size={20} className="mr-2" /> Upload
                        </label>
                      </div>
                    </div>
                    {(editingProduct?.image || newProduct.image) && (
                      <div className="w-32 h-32 rounded-2xl border overflow-hidden bg-gray-50">
                        <img src={editingProduct ? editingProduct.image : newProduct.image} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-8 bg-gray-50 border-t flex space-x-4">
                <button 
                  onClick={() => {
                    if (editingProduct) {
                      onUpdateProduct(editingProduct.id, editingProduct);
                      setEditingProduct(null);
                    } else {
                      onAddProduct(newProduct);
                      setNewProduct({ name: "", price: 0, category: "hello-kitty", image: "", tags: [], stock: 0 });
                    }
                    setActiveTab("products");
                  }}
                  className="bg-kawaii-accent text-white px-10 py-4 rounded-full font-bold flex-grow shadow-lg shadow-kawaii-accent/20"
                >
                  {editingProduct ? "Update Product" : "Save Product"}
                </button>
                <button 
                  onClick={() => { setActiveTab("products"); setEditingProduct(null); }}
                  className="bg-white text-gray-500 border-2 border-gray-100 px-10 py-4 rounded-full font-bold"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {activeTab === "settings" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-3xl">
            <h1 className="text-3xl font-bold text-kawaii-charcoal mb-8">Site Settings</h1>
            <div className="bg-white p-10 rounded-[3rem] shadow-sm space-y-8 border">
              <div>
                <label className="block text-sm font-bold mb-3 text-gray-600">Announcement Bar Text</label>
                <input 
                  type="text" 
                  value={config.announcement || ""}
                  onChange={(e) => onUpdateConfig({ announcement: e.target.value })}
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-gray-600">Hero Title</label>
                <input 
                  type="text" 
                  value={config.heroTitle || ""}
                  onChange={(e) => onUpdateConfig({ heroTitle: e.target.value })}
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-gray-600">Website Logo (URL or Upload)</label>
                <div className="flex flex-col space-y-4">
                  <div className="flex space-x-4">
                    <input 
                      type="text" 
                      value={config.logoUrl || ""}
                      onChange={(e) => onUpdateConfig({ logoUrl: e.target.value })}
                      className="flex-grow px-5 py-4 rounded-2xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none transition-colors" 
                      placeholder="https://example.com/logo.png"
                    />
                    <div className="relative">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              onUpdateConfig({ logoUrl: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden" 
                        id="logo-upload"
                      />
                      <label 
                        htmlFor="logo-upload"
                        className="bg-kawaii-soft-pink text-kawaii-accent px-6 py-4 rounded-2xl font-bold cursor-pointer hover:bg-kawaii-pink transition-colors flex items-center whitespace-nowrap"
                      >
                        <Plus size={20} className="mr-2" /> Subir Logo
                      </label>
                    </div>
                  </div>
                  {config.logoUrl && (
                    <div className="p-4 bg-gray-50 rounded-3xl border border-dashed flex items-center space-x-4">
                      <div className="w-20 h-20 bg-white rounded-2xl border flex items-center justify-center overflow-hidden p-2">
                        <img src={config.logoUrl} alt="Logo Preview" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Vista Previa del Logo</p>
                        <p className="text-[10px] text-gray-400 truncate max-w-[200px]">{config.logoUrl.startsWith('data:') ? 'Imagen Subida' : config.logoUrl}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-gray-600">Social Media Links</label>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Instagram size={20} className="text-gray-400" />
                      <input 
                        type="text" 
                        value={config.socialLinks?.instagram || ""}
                        onChange={(e) => onUpdateConfig({ socialLinks: { ...config.socialLinks, instagram: e.target.value } })}
                        placeholder="Instagram URL"
                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none text-sm"
                      />
                    </div>
                    <div className="flex items-center space-x-3">
                      <Facebook size={20} className="text-gray-400" />
                      <input 
                        type="text" 
                        value={config.socialLinks?.facebook || ""}
                        onChange={(e) => onUpdateConfig({ socialLinks: { ...config.socialLinks, facebook: e.target.value } })}
                        placeholder="Facebook URL"
                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Twitter size={20} className="text-gray-400" />
                      <input 
                        type="text" 
                        value={config.socialLinks?.twitter || ""}
                        onChange={(e) => onUpdateConfig({ socialLinks: { ...config.socialLinks, twitter: e.target.value } })}
                        placeholder="Twitter URL"
                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none text-sm"
                      />
                    </div>
                    <div className="flex items-center space-x-3">
                      <MessageCircle size={20} className="text-gray-400" />
                      <input 
                        type="text" 
                        value={config.socialLinks?.tiktok || ""}
                        onChange={(e) => onUpdateConfig({ socialLinks: { ...config.socialLinks, tiktok: e.target.value } })}
                        placeholder="TikTok URL"
                        className="w-full px-5 py-3 rounded-xl border-2 border-gray-100 focus:border-kawaii-accent focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-kawaii-soft-pink/20 rounded-3xl border border-kawaii-soft-pink/30 flex items-start space-x-4">
                <Info className="text-kawaii-accent mt-1" size={20} />
                <p className="text-xs text-gray-500 leading-relaxed">Changes to site settings are applied instantly to the public storefront. Make sure to double-check your spelling for the best customer experience!</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [user, setUser] = useState<AppUser | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [config, setConfig] = useState<SiteConfig>({
    announcement: "",
    heroTitle: "",
    heroDescription: ""
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Fetch initial data
    fetch("/api/products").then(res => res.json()).then(setProducts);
    fetch("/api/orders").then(res => res.json()).then(setOrders);
    fetch("/api/messages").then(res => res.json()).then(setMessages);
    fetch("/api/users").then(res => res.json()).then(setUsers);
    fetch("/api/tickets").then(res => res.json()).then(setTickets);
    fetch("/api/config").then(res => res.json()).then(setConfig);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAddProduct = async (product: any) => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });
    const data = await res.json();
    setProducts([...products, data]);
  };

  const handleUpdateProduct = async (id: string, updates: any) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates)
    });
    const data = await res.json();
    setProducts(products.map(p => p.id === id ? data : p));
  };

  const handleDeleteProduct = async (id: string) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSendMessage = async (formData: any) => {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    setMessages([data, ...messages]);
  };

  const handleUpdateConfig = async (newConfig: any) => {
    const res = await fetch("/api/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newConfig)
    });
    const data = await res.json();
    setConfig(data);
  };

  const handleUpdateMessageStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    setMessages(messages.map(m => m.id === id ? data : m));
  };

  const handleUpdateOrderStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    setOrders(orders.map(o => o.id === id ? data : o));
  };

  const handleLogin = async (email: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Login failed");
    }
    const userData = await res.json();
    setUser(userData);
    setIsAuthModalOpen(false);
  };

  const handleRegister = async (userData: any) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Registration failed");
    }
    // Refresh users list for admin
    fetch("/api/users").then(res => res.json()).then(setUsers);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleCreateTicket = async (ticketData: any) => {
    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...ticketData, userId: user?.id })
    });
    const data = await res.json();
    setTickets([data, ...tickets]);
  };

  const handleUpdateTicketStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    setTickets(tickets.map(t => t.id === id ? data : t));
  };

  const handleReplyTicket = async (id: string, message: string) => {
    const res = await fetch(`/api/tickets/${id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, role: "admin" })
    });
    const data = await res.json();
    setTickets(tickets.map(t => t.id === id ? data : t));
  };

  const handleAddToCart = (product: any) => {
    const quantity = product.quantity || 1;
    const color = product.color || "";
    const existing = cart.find(i => i.id === product.id && i.color === color);
    if (existing) {
      setCart(cart.map(i => (i.id === product.id && i.color === color) ? { ...i, quantity: i.quantity + quantity } : i));
    } else {
      setCart([...cart, { ...product, quantity, color }]);
    }
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: any) => {
    handleAddToCart(product);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart(cart.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(cart.filter(i => i.id !== id));
  };

  const handleCheckout = async (orderData: any) => {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData)
    });
    const newOrder = await res.json();
    setOrders([newOrder, ...orders]);
    setCart([]);
    // Refresh products to show updated stock
    fetch("/api/products").then(res => res.json()).then(setProducts);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen selection:bg-kawaii-pink selection:text-kawaii-accent relative">
          <KawaiiDecorations />
          <div className="relative z-10">
            <Routes>
              {/* Admin Route - No Navbar/Footer */}
              <Route path="/admin/*" element={
                <Admin 
                  products={products} 
                  orders={orders} 
                  messages={messages}
                  users={users}
                  tickets={tickets}
                  config={config}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onUpdateMessageStatus={handleUpdateMessageStatus}
                  onUpdateConfig={handleUpdateConfig}
                  onUpdateTicketStatus={handleUpdateTicketStatus}
                  onReplyTicket={handleReplyTicket}
                />
              } />

              {/* Public Routes */}
              <Route path="*" element={
                <>
                  <div className="bg-kawaii-accent text-white text-center py-2 text-xs font-medium tracking-wide">
                    {config.announcement}
                  </div>
                <Navbar 
                  scrolled={scrolled} 
                  isMenuOpen={isMenuOpen} 
                  setIsMenuOpen={setIsMenuOpen} 
                  cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
                  onOpenCart={() => setIsCartOpen(true)}
                  user={user}
                  onOpenAuth={() => setIsAuthModalOpen(true)}
                  config={config}
                />
                <AnimatePresence>
                  {isAuthModalOpen && (
                    <AuthModal 
                      isOpen={isAuthModalOpen}
                      onClose={() => setIsAuthModalOpen(false)}
                      onLogin={handleLogin}
                      onRegister={handleRegister}
                    />
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {isCartOpen && (
                    <CartModal 
                      isOpen={isCartOpen} 
                      onClose={() => setIsCartOpen(false)} 
                      cart={cart}
                      onUpdateQuantity={handleUpdateCartQuantity}
                      onRemove={handleRemoveFromCart}
                      onCheckout={handleCheckout}
                      user={user}
                    />
                  )}
                </AnimatePresence>
                <Routes>
                  <Route path="/" element={<Home config={config} />} />
                  <Route path="/shop" element={<Shop products={products} onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} />} />
                  <Route path="/dashboard" element={
                    user ? (
                      <CustomerDashboard 
                        user={user} 
                        orders={orders.filter(o => o.userId === user.id)}
                        tickets={tickets.filter(t => t.userId === user.id)}
                        onLogout={handleLogout}
                        onCreateTicket={handleCreateTicket}
                      />
                    ) : (
                      <Home config={config} />
                    )
                  } />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/policies" element={<Policies />} />
                  <Route path="/about" element={<AboutUs />} />
                </Routes>
                <FloatingContactButton onSendMessage={handleSendMessage} />
                <Footer config={config} />
              </>
            } />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
    </LanguageProvider>
  );
}
