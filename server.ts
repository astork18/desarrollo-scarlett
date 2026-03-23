import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Mock Database
  let products = [
    {
      id: "1",
      name: "Hello Kitty Plush",
      price: 24.99,
      category: "hello-kitty",
      image: "https://picsum.photos/seed/hkplush/400/500",
      tags: ["new", "best-seller"],
      stock: 15,
      description: "This adorable Hello Kitty plush is the perfect companion for any Sanrio fan. Made with high-quality, soft materials, it's great for cuddling or displaying on your shelf.",
      colors: ["Pink", "Red", "Blue"]
    },
    {
      id: "2",
      name: "My Melody Keychain",
      price: 12.50,
      category: "my-melody",
      image: "https://picsum.photos/seed/mmkey/400/500",
      tags: ["new"],
      stock: 50,
      description: "Carry a touch of cuteness wherever you go with this My Melody keychain. Features a durable clip and a charming design that brightens up any set of keys.",
      colors: ["Pink", "White"]
    },
    {
      id: "3",
      name: "Kuromi Backpack",
      price: 45.00,
      category: "kuromi",
      image: "https://picsum.photos/seed/kuroback/400/500",
      tags: ["best-seller"],
      stock: 8,
      description: "Show off your edgy side with this stylish Kuromi backpack. Spacious enough for all your essentials, it features adjustable straps and a unique design that stands out.",
      colors: ["Black", "Purple"]
    },
    {
      id: "4",
      name: "Sanrio Stationery Set",
      price: 18.00,
      category: "scoops",
      image: "https://picsum.photos/seed/sanriostat/400/500",
      tags: ["new"],
      stock: 25,
      description: "Make your notes more adorable with this complete Sanrio stationery set. Includes notebooks, pens, and stickers featuring your favorite characters.",
      colors: ["Multicolor"]
    }
  ];

  let orders = [
    {
      id: "ORD-12345",
      customer: "Jane Doe",
      email: "jane@example.com",
      phone: "+1 555-0123",
      address: "123 Kawaii Lane",
      city: "Sanrio City",
      zip: "90210",
      items: [{ name: "Hello Kitty Plush", quantity: 1, price: 24.99 }],
      total: 24.99,
      status: "Delivered",
      date: "2026-03-20T10:30:00Z",
      paymentMethod: "PayPal"
    },
    {
      id: "ORD-12346",
      customer: "John Smith",
      email: "john@example.com",
      phone: "+1 555-4567",
      address: "456 Pastel Road",
      city: "Cute Town",
      zip: "12345",
      items: [{ name: "Kuromi Backpack", quantity: 1, price: 45.00 }],
      total: 45.00,
      status: "Shipped",
      date: "2026-03-21T14:20:00Z",
      paymentMethod: "Clover"
    }
  ];

  let siteConfig = {
    announcement: "✨ BIENVENIDOS A SCARLETT'S CUTE FINDS - ENVÍOS GRATIS EN COMPRAS MAYORES A $50 ✨",
    heroTitle: "¡Encuentra la Magia en Cada Detalle!",
    heroDescription: "Tu destino favorito para accesorios, papelería y tesoros inspirados en el mundo Sanrio. ¡Haz que tu día sea más adorable!",
    logoUrl: "https://storage.googleapis.com/mle-hosting-node.appspot.com/scarletts-logo.png",
    socialLinks: {
      instagram: "https://instagram.com/scarlettscutefinds",
      facebook: "https://facebook.com/scarlettscutefinds",
      tiktok: "https://tiktok.com/@scarlettscutefinds",
      twitter: "https://twitter.com/scarlettscute"
    }
  };

  let users = [
    {
      id: "USR-1",
      name: "Scarlett",
      lastName: "Admin",
      email: "streamingalejandro8@gmail.com",
      password: "password123",
      role: "admin",
      phone: "+1 234 567 890",
      country: "USA"
    },
    {
      id: "USR-2",
      name: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      password: "password123",
      role: "customer",
      phone: "+1 555-0123",
      country: "Canada"
    }
  ];

  let tickets = [
    {
      id: "TCK-1",
      userId: "USR-2",
      subject: "Shipping Delay",
      message: "My order ORD-12345 hasn't arrived yet.",
      status: "open",
      date: "2026-03-21T10:00:00Z",
      replies: []
    }
  ];

  // API Routes
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  // Auth Routes
  app.post("/api/auth/register", (req, res) => {
    const { name, lastName, email, password, phone, country } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const newUser = {
      id: `USR-${Date.now()}`,
      name,
      lastName,
      email,
      password,
      role: "customer",
      phone,
      country
    };
    users.push(newUser);
    res.status(201).json(newUser);
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json(user);
  });

  app.post("/api/auth/forgot-password", (req, res) => {
    const { email } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // In a real app, send email. Here we just return success.
    res.json({ message: "Recovery email sent" });
  });

  app.post("/api/auth/reset-password", (req, res) => {
    const { email, newPassword } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.password = newPassword;
    res.json({ message: "Password reset successful" });
  });

  // Users API
  app.get("/api/users", (req, res) => {
    res.json(users);
  });

  app.get("/api/users/:id/orders", (req, res) => {
    const { id } = req.params;
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const userOrders = orders.filter(o => o.email === user.email);
    res.json(userOrders);
  });

  // Tickets API
  app.get("/api/tickets", (req, res) => {
    res.json(tickets);
  });

  app.get("/api/users/:id/tickets", (req, res) => {
    const { id } = req.params;
    res.json(tickets.filter(t => t.userId === id));
  });

  app.post("/api/tickets", (req, res) => {
    const newTicket = {
      ...req.body,
      id: `TCK-${Date.now()}`,
      date: new Date().toISOString(),
      status: "open",
      replies: []
    };
    tickets.push(newTicket);
    res.status(201).json(newTicket);
  });

  app.patch("/api/tickets/:id", (req, res) => {
    const { id } = req.params;
    tickets = tickets.map(t => t.id === id ? { ...t, ...req.body } : t);
    res.json(tickets.find(t => t.id === id));
  });

  app.post("/api/products", (req, res) => {
    const newProduct = { ...req.body, id: Date.now().toString(), stock: req.body.stock || 0 };
    products.push(newProduct);
    res.status(201).json(newProduct);
  });

  app.put("/api/products/:id", (req, res) => {
    const { id } = req.params;
    products = products.map(p => p.id === id ? { ...p, ...req.body } : p);
    res.json(products.find(p => p.id === id));
  });

  app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;
    products = products.filter(p => p.id !== id);
    res.status(204).send();
  });

  // Orders API
  app.get("/api/orders", (req, res) => {
    res.json(orders);
  });

  app.post("/api/orders", (req, res) => {
    const newOrder = {
      ...req.body,
      id: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
      date: new Date().toISOString(),
      status: "Pending"
    };
    
    // Update stock
    newOrder.items.forEach((item: any) => {
      const product = products.find(p => p.name === item.name);
      if (product) {
        product.stock = Math.max(0, product.stock - item.quantity);
      }
    });

    orders.push(newOrder);
    res.status(201).json(newOrder);
  });

  app.patch("/api/orders/:id", (req, res) => {
    const { id } = req.params;
    orders = orders.map(o => o.id === id ? { ...o, ...req.body } : o);
    res.json(orders.find(o => o.id === id));
  });

  // Messages API
  let messages = [
    {
      id: "MSG-1",
      name: "Alice Kawaii",
      email: "alice@example.com",
      phone: "+1 234 567 890",
      content: "Hi! Do you have the Kuromi backpack in purple?",
      date: "2026-03-22T09:00:00Z",
      status: "unread"
    }
  ];

  app.get("/api/messages", (req, res) => {
    res.json(messages);
  });

  app.post("/api/messages", (req, res) => {
    const newMessage = {
      ...req.body,
      id: `MSG-${Date.now()}`,
      date: new Date().toISOString(),
      status: "unread"
    };
    messages.push(newMessage);
    res.status(201).json(newMessage);
  });

  app.patch("/api/messages/:id", (req, res) => {
    const { id } = req.params;
    messages = messages.map(m => m.id === id ? { ...m, ...req.body } : m);
    res.json(messages.find(m => m.id === id));
  });

  app.get("/api/config", (req, res) => {
    res.json(siteConfig);
  });

  app.put("/api/config", (req, res) => {
    siteConfig = { ...siteConfig, ...req.body };
    res.json(siteConfig);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
