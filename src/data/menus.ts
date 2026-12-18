import type { Menu, Tab } from "../type";

export const categories: Tab[] = ["전체", "만년필", "잉크", "노트"];

// category는 위 categories 중 하나예요
export const menus: Menu[] = [
    { id: 1, name: "만년필", category: "만년필", price: 5500, emoji: "🖋️", color: "#FEF3C7", desc: "막 쓰기 나쁘지 않은 저렴한 만년필" },
    { id: 2, name: "병잉크 - 블랙", category: "잉크", price: 8000, emoji: "🫙", color: "#EDE9FE", desc: "검정색 잉크" },
    { id: 3, name: "병잉크 - 블루블랙", category: "잉크", price: 8000, emoji: "🫙", color: "#ECFDF5", desc: "블루블랙 잉크" },
    { id: 4, name: "병잉크 - 블루", category: "잉크", price: 8000, emoji: "🫙", color: "#F1F5F9", desc: "파란색 잉크" },
    { id: 5, name: "노트", category: "노트", price: 3000, emoji: "📓", color: "#FFF7ED", desc: "80매짜리 노트" },
];
