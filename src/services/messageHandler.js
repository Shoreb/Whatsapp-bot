//Manejar mis mensajes
import whatsappService from '../services/whatsappService.js';

class MessageHandler {
  async handleIncomingMessage(message, senderInfo) {

    console.log(message, senderInfo);

    if (message?.type === 'text') {
      const incomingMessage = message.text.body.toLowerCase().trim();

      if(this.isGreeting(incomingMessage)) {
        await this.sendWelcomeMessage(message.from, message.id, senderInfo);
      } else {
        const text = message.text.body;
        const response = `${text}`;
        await whatsappService.sendMessage(message.from, response, message.id);
      }
      await whatsappService.markAsRead(message.id);
    }
  }
  //Funcion
  isGreeting(message) {
    const greetings =["hola", "buenos dias"];
    return greetings.includes(message); //retorna un booleano
  }

  getSenderName(senderInfo) {
  const fullName = senderInfo?.profile?.name;

  if (!fullName) {
    return "Cliente bello";
  }

  // Limpia espacios extra
  const cleanName = fullName.trim();

  // Divide por espacios
  const nameParts = cleanName.split(/\s+/);

  // Toma solo el primer nombre
  const firstName = nameParts[0];

  return firstName;
}

  async sendWelcomeMessage(to, messageId, senderInfo) {
    const name = this.getSenderName(senderInfo);
    const welcomeMessage = `Hola ${name}, Bienvenido a FRITOS MAYITO, un gusto atenderle! ¿En qué puedo ayudarte hoy?`;
    await whatsappService.sendMessage(to, welcomeMessage, messageId);
  }

}

export default new MessageHandler();