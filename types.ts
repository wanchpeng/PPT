
export interface Slide {
  title: string;
  content: string[];
  image_description: string;
}

export enum AppStatus {
  IDLE,
  PROCESSING,
  SUCCESS,
  ERROR,
}
