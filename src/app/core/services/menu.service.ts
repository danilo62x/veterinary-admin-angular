import { Injectable } from '@angular/core';

export interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
  badge?: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Clínica',
      items: [
        { label: 'Pets', icon: 'paw', href: '/pets' },
        { label: 'Tutores', icon: 'users', href: '/tutores' },
        { label: 'Consultas', icon: 'stethoscope', href: '/consultas' },
        { label: 'Vacinas', icon: 'syringe', href: '/vacinas' },
        { label: 'Veterinários', icon: 'user', href: '/veterinarios' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ];
}
