//Manejar mis mensajes
import whatsappService from '../services/whatsappService.js';

class MessageHandler {
  async handleIncomingMessage(message) {
    if (message?.type === 'text') {
      const text = message.text.body;
      const response = `${text}`;
      await whatsappService.sendMessage(message.from, response, message.id);
      await whatsappService.markAsRead(message.id);
    }
  }
}

export default new MessageHandler();