// The four views you can switch between. If you add a page, add its key here.
export type View = 'home' | 'list' | 'signin' | 'signup';

export interface Product {
  id: number;
  created_at: string;
  user_id: string;
  // TODO: add your 5+ fields here
  Name: string;
  Role: string;
  imgsrc: string;
  Pros: string;
  Cons: string;
}
