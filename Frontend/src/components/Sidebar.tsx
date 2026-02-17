import { Link, useLocation } from 'react-router-dom';
import Alphalogo from '../assets/Alphalogo.png'
import { 
  FiLayout, 
  FiTrendingUp, 
  FiServer, 
  FiClock, 
  FiStar,
  FiTag,
  FiSettings,
  FiX
} from 'react-icons/fi';

interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
  const location = useLocation();

  const menuItems: SidebarItem[] = [
    { label: 'Dashboard', icon: <FiLayout size={20} />, path: '/' },
    { label: 'Trending Signals', icon: <FiTrendingUp size={20} />, path: '/trending', badge: 12 },
    { label: 'Testnets', icon: <FiServer size={20} />, path: '/testnets', badge: 8 },
    { label: 'Waitlists', icon: <FiClock size={20} />, path: '/waitlists', badge: 5 },
    { label: 'High Airdrop Probability', icon: <FiStar size={20} />, path: '/high-probability', badge: 3 },
  ];

  const categoryItems: SidebarItem[] = [
    { label: 'DeFi', icon: <FiTag size={18} />, path: '/category/defi' },
    { label: 'Infra', icon: <FiTag size={18} />, path: '/category/infra' },
    { label: 'L2', icon: <FiTag size={18} />, path: '/category/l2' },
    { label: 'AI', icon: <FiTag size={18} />, path: '/category/ai' },
    { label: 'NFT', icon: <FiTag size={18} />, path: '/category/nft' },
    { label: 'Gaming', icon: <FiTag size={18} />, path: '/category/gaming' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && onClose && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed left-0 top-0 h-screen w-64 bg-black border-r border-gray-800 flex flex-col z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:!translate-x-0
      `}>
        {/* Logo Section */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="w-14 h-14 rounded-xl  flex items-center justify-center">


               <img src={Alphalogo} alt="" />

            </div>
            <span className="text-white font-semibold text-lg">AlphaFarm</span>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <FiX size={24} />
            </button>
          )}
        </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-4">
        {/* Main Menu */}
        <div className="mb-8">
          <div className="px-3 mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Main</span>
          </div>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`
                  flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-blue-600/20 to-blue-500/10 text-blue-400 border-l-2 border-blue-500'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-blue-500/20 text-blue-400 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <div className="px-3 mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Categories</span>
          </div>
          <div className="space-y-1">
            {categoryItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-blue-600/20 to-blue-500/10 text-blue-400'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }
                `}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Settings */}
      <div className="border-t border-gray-800 p-4">
        <Link
          to="/settings"
          onClick={onClose}
          className={`
            flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
            ${isActive('/settings')
              ? 'bg-gradient-to-r from-orange-600/20 to-amber-500/10 text-amber-400'
              : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }
          `}
        >
          <FiSettings size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
