import { Bath, Heart, House, Phone, ShoppingBag, type LucideIcon } from 'lucide-react'

/** Chave do rótulo de cada link em `t.common.nav`. */
export type NavKey = 'home' | 'about' | 'products' | 'services' | 'contact'

/** Links de navegação (cabeçalho, menu mobile e rodapé). */
export const NAV_ITEMS: { href: string; key: NavKey; icon: LucideIcon }[] = [
  { href: '#inicio', key: 'home', icon: House },
  { href: '#quem-somos', key: 'about', icon: Heart },
  { href: '#produtos', key: 'products', icon: ShoppingBag },
  { href: '#servicos', key: 'services', icon: Bath },
  { href: '#contato', key: 'contact', icon: Phone },
]
