import express from "express";
import cors from "cors";
import TelegramBot from "node-telegram-bot-api";

const app = express();


app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));

app.use(express.json());

const token = "8367935604:AAGfrnJISgpmcGrGmCVSBqwXRxM33AqRyqs";
const chatId = "5928132859";
const bot = new TelegramBot(token, { polling: false }); // Add polling: false

// Add request validation middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Add root route for testing
app.get("/", (req, res) => {
  res.json({ message: "PizzaMania API is running!" });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.post("/order", async (req, res) => {
  try {
    console.log("Received order request:", req.body);

    // Input validation
    const { name, address, phone, cart } = req.body;
    
    if (!name || !address || !phone || !cart || !Array.isArray(cart)) {
      return res.status(400).json({ 
        success: false, 
        message: "Missing or invalid order data" 
      });
    }

    if (cart.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: "Cart is empty" 
      });
    }

    // Build message
    let message = `🍕 *New PizzaMania Order!* 🍕\n\n`;
    message += `*Customer Details:*\n`;
    message += `👤 *Name:* ${name}\n`;
    message += `🏠 *Address:* ${address}\n`;
    message += `📞 *Phone:* ${phone}\n`;
    message += `*Order Items:*\n`;

    let total = 0;
    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      message += `- ${item.name} (x${item.quantity}) - Rs.${itemTotal.toFixed(2)}\n`;
      total += itemTotal;
    });

    message += `\n*Total Amount:* Rs.${total.toFixed(2)}`;

    // Send to Telegram with timeout
    await bot.sendMessage(chatId, message, { 
      parse_mode: "Markdown",
      timeout: 10000 // 10 second timeout
    });
    
    console.log("Order sent to Telegram successfully.");
    res.json({ 
      success: true, 
      message: "Order placed successfully!",
      orderTotal: total
    });

  } catch (error) {
    console.error("Order processing error:", error);
    
    // More specific error messages
    let errorMessage = "Failed to process order";
    if (error.code === 'ETELEGRAM') {
      errorMessage = "Telegram API error - check bot token and chat ID";
    } else if (error.timeout) {
      errorMessage = "Request timeout - please try again";
    }

    res.status(500).json({ 
      success: false, 
      message: errorMessage,
      error: error.message 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({ 
    success: false, 
    message: "Internal server error" 
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: "Endpoint not found" 
  });
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
  console.log("📞 Health check: http://localhost:3000/health");
});