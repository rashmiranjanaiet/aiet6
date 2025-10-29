
export interface Department {
  name: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

export interface CampusLifeItem {
  name: string;
  description: string;
  icon: React.ReactNode;
}

export enum MessageAuthor {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  author: MessageAuthor;
  text: string;
}

export type AspectRatio = '16:9' | '9:16';
