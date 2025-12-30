
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Testimonial {
  text: string;
  author: string;
  rating: number;
}
