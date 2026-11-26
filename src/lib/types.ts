export type Category = "design" | "video";
export type SubCategory = "Marketing & Social" | "Product & Print";

export interface CreativeProject {
  title: string;
  description: string;
  images: string[];
  category: Category;
  subCategory?: SubCategory;
  stack?: string[];
  liveUrl?: string;
  githubUrl?: string;
  challenge?: string;
  role?: string;
  process?: string;
  solution?: string;
  results?: string;
  caseStudygallery?: {
    title?: string;
    images: string[];
  }[];
}
