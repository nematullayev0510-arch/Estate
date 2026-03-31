import { NavLink } from 'react-router-dom';
import { Compass, Truck, MessageSquare, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function BottomNav() {
  const { t } = useTranslation();

  const navItems = [
    { to: '/', icon: Compass, label: t('discover') },
    { to: '/logistika', icon: Truck, label: t('logistics') },
    { to: '/inquiry', icon: MessageSquare, label: t('inquiry') },
    { to: '/profile', icon: User, label: t('profile') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#112240] border-t border-[#233554] z-50">
      <div className="max-w-md mx-auto px-6 py-3 flex justify-between items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-colors duration-200 ${
                isActive ? 'text-[#64ffda]' : 'text-[#8892b0] hover:text-[#ccd6f6]'
              }`
            }
          >
            <item.icon size={24} strokeWidth={1.5} />
            <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
