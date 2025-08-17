import { products, searchProducts, Product } from '../data/products';

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  products?: Product[];
}

export class ChatBot {
  private bonusPoints: number = 406;

  generateResponse(userMessage: string): ChatMessage {
    const lowercaseMessage = userMessage.toLowerCase();
    const timestamp = new Date();
    const id = `msg-${timestamp.getTime()}`;

    // Bonus points query
    if (lowercaseMessage.includes('bonus') && lowercaseMessage.includes('point')) {
      return {
        id,
        text: `You currently have ${this.bonusPoints} bonus points, which have a cash value of $${(this.bonusPoints * 0.1067).toFixed(2)}.`,
        isUser: false,
        timestamp
      };
    }

    // Warranty queries
    if (lowercaseMessage.includes('warranty')) {
      if (lowercaseMessage.includes('women') && lowercaseMessage.includes('hiking') && lowercaseMessage.includes('boot')) {
        const product = products.find(p => p.name.toLowerCase().includes('women') && p.name.toLowerCase().includes('hiking'));
        return {
          id,
          text: `Our women's hiking boots come with a ${product?.warranty || '2 year'} warranty covering manufacturing defects and material issues.`,
          isUser: false,
          timestamp,
          products: product ? [product] : []
        };
      }
      return {
        id,
        text: 'Our products typically come with warranties ranging from 1-5 years depending on the item. What specific product are you asking about?',
        isUser: false,
        timestamp
      };
    }

    // Tent queries
    if (lowercaseMessage.includes('tent') && (lowercaseMessage.includes('two') || lowercaseMessage.includes('2'))) {
      const tentProduct = products.find(p => p.name.toLowerCase().includes('tent'));
      if (tentProduct) {
        return {
          id,
          text: `Yes, we have the ${tentProduct.name}, a two-person travel tent designed for comfort, durability, and portability. It features ample space for two adults, a dual-layer ventilated design for airflow, and a high-density ripstop nylon fabric for durability. It weighs 4.8 lbs and comes with user-friendly features like D-shaped doors and integrated mesh pockets.`,
          isUser: false,
          timestamp,
          products: [tentProduct]
        };
      }
    }

    // Boys shoes recommendation
    if (lowercaseMessage.includes('boy') && (lowercaseMessage.includes('shoe') || lowercaseMessage.includes('hiking'))) {
      const boysShoes = products.find(p => p.name.toLowerCase().includes('boy'));
      if (boysShoes) {
        return {
          id,
          text: `I recommend our ${boysShoes.name}. They're lightweight and durable hiking shoes perfect for young adventurers, featuring non-slip rubber soles, quick-dry mesh lining, and reinforced toe protection.`,
          isUser: false,
          timestamp,
          products: [boysShoes]
        };
      }
    }

    // General product search
    const searchResults = searchProducts(userMessage);
    if (searchResults.length > 0) {
      const product = searchResults[0];
      return {
        id,
        text: `I found some great options for you! The ${product.name} might be perfect. ${product.description}`,
        isUser: false,
        timestamp,
        products: [product]
      };
    }

    // Greeting
    if (lowercaseMessage.includes('hello') || lowercaseMessage.includes('hi') || lowercaseMessage.includes('help')) {
      return {
        id,
        text: 'Hello! My name is Lisa. How can I help you today? I can assist you with product recommendations, warranty information, and answer any questions about our outdoor gear.',
        isUser: false,
        timestamp
      };
    }

    // Default response
    return {
      id,
      text: 'I\'d be happy to help you with that! Could you be more specific about what outdoor gear you\'re looking for? I can help with tents, hiking boots, climbing gear, bikes, snow equipment, paddles, or yoga gear.',
      isUser: false,
      timestamp
    };
  }
}