// Cargar variables de entorno
require('dotenv').config();

// Importar dependencias
const express = require('express');
const axios = require('axios');

// Crear app
const app = express();

// Middleware
app.use(express.json());

// Variables
const port = process.env.PORT || 3000;
const verifyToken = process.env.WEBHOOK_VERIFY_TOKEN;

// Verificación del webhook (GET)
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('WEBHOOK VERIFIED');
    res.status(200).send(challenge);
  } else {
    console.log('VERIFICATION FAILED');
    res.sendStatus(403);
  }
});

// Recepción de mensajes (POST)
app.post('/webhook', async (req, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);

  console.log(`\n Webhook recibido: ${timestamp}\n`);
  console.log(JSON.stringify(req.body, null, 2));

  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (message?.type === 'text') {
    const from = message.from;
    const text = message.text.body;

    console.log('Texto:', text);

    try {
      // RESPUESTA AUTOMÁTICA
      await axios.post(
        `https://graph.facebook.com/${process.env.API_VERSION}/${process.env.BUSINESS_PHONE}/messages`,
        {
          messaging_product: "whatsapp",
          to: from,
          text: {
            body: `${text}`
          }
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.API_TOKEN}`,
            "Content-Type": "application/json"
          }
        }
      );

      console.log('Mensaje enviado');
    } catch (error) {
      console.error('Error enviando mensaje:', error.response?.data || error.message);
    }
  }

  res.sendStatus(200);
});

// Levantar servidor
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en puerto ${port}`);
});