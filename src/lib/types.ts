export interface GameMesage {
  id: string;
  role: 'user' | 'assitant';
  content: string
  image?: string;
  imageLoading?: string;
}

export interface GeneratedImage {
  base64Data: string;
  mediaType: string;
  uint8ArrayData?: string;
}