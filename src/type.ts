export type Category = "만년필" | "잉크" | "노트";
export type Tab = "전체" | Category;

export type Menu = {
  id: number;
  name: string;
  category: Category;
  price: number;
  emoji: string;
  color: string;
  desc: string;
};

export type CartItem = Menu & { count: number };
export type AddToCart = (menu: Menu, count: number) => void;
export type OrderInfo = { count: number; total: number };
