import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Chargily Pay API Base URL
  const CHARGILY_API_URL = 'https://pay.chargily.net/test/api/v2'; // Using test environment by default

  // API Endpoints
  app.post('/api/payment/checkout', async (req, res) => {
    try {
      const { plan, userId, userEmail } = req.body;
      const secretKey = process.env.CHARGILY_SECRET_KEY;

      if (!secretKey || secretKey === 'MY_CHARGILY_SECRET_KEY') {
        return res.status(500).json({ error: 'Chargily keys not configured' });
      }

      const response = await axios.post(
        `${CHARGILY_API_URL}/checkouts`,
        {
          items: [
            {
              price_id: plan.chargilyPriceId || '639', // Fallback or mapping
              quantity: 1,
            },
          ],
          success_url: `${process.env.APP_URL}/payment-success?session_id={CHECKOUT_ID}`,
          failure_url: `${process.env.APP_URL}/payment-failed`,
          metadata: {
            userId,
            planId: plan.id,
            userEmail,
          },
        },
        {
          headers: {
            'Authorization': `Bearer ${secretKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      res.json({ checkout_url: response.data.checkout_url });
    } catch (error: any) {
      console.error('Chargily Error:', error.response?.data || error.message);
      res.status(500).json({ error: 'Failed to create checkout' });
    }
  });

  // Webhook for Chargily (simplified for this applet)
  app.post('/api/payment/webhook', (req, res) => {
    // In a real app, verify signature here
    const event = req.body;
    console.log('Payment Webhook:', event.type);
    
    // Logic to update Firestore would typically happen here via Firebase Admin
    // Since we are in AI Studio, we might prefer triggering client-side logic 
    // or using a service account if available.
    
    res.json({ received: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
