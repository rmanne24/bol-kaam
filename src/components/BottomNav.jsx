import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'jobs', label: 'Jobs', icon: 'work_outline' },
  { id: 'invoice', label: 'Invoices', icon: 'receipt_long' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export default function BottomNav({ current }) {
  const { setScreen } = useApp();

  return (
    <nav
      aria-label="Main Navigation"
      className="no-print fixed bottom-0 left-0 right-0 bg-surface-card border-t border-outline-subtle z-20"
    >
      <div className="max-w-md mx-auto grid grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreen(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[60px] flex flex-col items-center justify-center gap-gutter-xs border-t-2 transition-colors duration-state-change ${
                active
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant hover:text-primary border-transparent'
              }`}
            >
              <span
                className="material-symbols-outlined text-[24px]"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span
                className={`font-label ${active ? 'text-label-sm' : 'text-label-md'}`}
                data-design-text-token={active ? 'label-sm' : 'label-md'}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
