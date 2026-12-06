export interface CareerGuideSection {
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface CareerGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  keyTakeaways: string[];
  sections: CareerGuideSection[];
}
