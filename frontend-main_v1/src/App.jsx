import './App.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apibaseurl } from './lib.js';

const App = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/home');
      return;
    }

    const fetchUserInfo = async () => {
      try {
        const response = await fetch(`${apibaseurl}/authservice/uinfo`, {
          method: 'GET',
          headers: {
            Token: token,
          },
        });

        const data = await response.json();
        if (response.ok && data?.code === 200) {
          setUserName(data.name || 'User');
        } else {
          console.error('User info failed:', data);
          localStorage.removeItem('token');
          navigate('/home');
        }
      } catch (err) {
        console.error('Fetch user info error:', err);
        localStorage.removeItem('token');
        navigate('/home');
      }
    };

    const fetchMenu = async () => {
      const fetchBackendMenu = async (url) => {
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            Token: token,
          },
        });

        if (!response.ok) {
          const errorData = await response.text();
          throw new Error(errorData || response.statusText || 'Request failed');
        }

        return response.json();
      };

      const normalizeMenuResponse = (response) =>
        Array.isArray(response)
          ? response
          : Array.isArray(response.menu)
          ? response.menu
          : [];

      const tryLoadMenu = async () => {
        const menuResponse = await fetchBackendMenu(`${apibaseurl}/authservice/menu`);
        const items = normalizeMenuResponse(menuResponse);

        if (items.length >= 5) {
          return items;
        }

        console.warn('authservice/menu returned fewer than 5 items, loading full menu from /menu');
        const fallbackResponse = await fetchBackendMenu(`${apibaseurl}/menu`);
        return normalizeMenuResponse(fallbackResponse);
      };

      try {
        const items = await tryLoadMenu();

        if (items.length === 0) {
          setMenuError('Menu items not found. Backend must provide /authservice/menu or /menu.');
        }
        setMenuItems(items);
      } catch (err) {
        console.error('Menu fetch failed on both endpoints:', err);
        setMenuError('Could not load menu from backend. Check /authservice/menu or /menu.');
      } finally {
        setMenuLoading(false);
      }
    };

    fetchUserInfo();
    fetchMenu();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/home');
  };

  const goTo = (item) => {
    const route = deriveRouteFromMenu(item);

    if (item.url && item.url.startsWith('http')) {
      window.location.href = item.url;
      return;
    }

    navigate(route);
  };

  const titleCase = (text = '') =>
    text
      .toString()
      .trim()
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

  const toRouteSlug = (text = '') =>
    text
      .toString()
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/_+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-');

  const deriveRouteFromMenu = (item) => {
    if (!item) return '/';
    if (item.path) return item.path;
    if (item.url && !item.url.startsWith('http')) return item.url;

    const raw = (item.menu || item.label || item.title || item.name || '').toString().trim().toLowerCase();
    if (raw.includes('dashboard')) return '/dashboard';
    if (raw.includes('task') && raw.includes('manager')) return '/task-manager';
    if (raw.includes('user') && raw.includes('manager')) return '/user';
    if (raw.includes('profile')) return '/my-profile';

    const slug = toRouteSlug(raw);
    return slug ? `/${slug}` : '/dashboard';
  };

  const labelMap = {
    dashboard: 'Dashboard',
    mytask: 'My Task',
    taskmanager: 'Task Manager',
    'task manager': 'Task Manager',
    usermanager: 'User',
    'user manager': 'User',
    myprofile: 'My Profile',
    profile: 'Profile',
  };

  const iconMap = {
    dashboard: '📊',
    mytask: '🧵',
    taskmanager: '🗂️',
    'task manager': '🗂️',
    usermanager: '👤',
    'user manager': '👤',
    myprofile: '👤',
    profile: '👤',
  };

  const formatRawLabel = (rawLabel) => {
    const normalized = rawLabel.toString().trim().toLowerCase().replace(/[-_]/g, ' ');
    if (labelMap[normalized]) {
      return labelMap[normalized];
    }
    return titleCase(normalized.replace(/([a-z])([A-Z])/g, '$1 $2'));
  };

  const renderLabel = (item) => {
    const rawLabel = item.label || item.title || item.name || item.menu || 'Menu Item';
    return formatRawLabel(rawLabel);
  };

  const renderIcon = (item) => {
    if (item.icon) return item.icon;
    const key = (item.label || item.title || item.name || item.menu || '').toString().toLowerCase();
    return iconMap[key] || '•';
  };

  return (
    <div className='dashboard-shell'>
      <header className='dashboard-topbar'>
        <div className='topbar-brand'>
          <div className='topbar-logo'>
            <img src='/logoico.png' alt='Micro Task Hub' />
          </div>
          <div className='topbar-brand-text'>
            <span className='brand-name'>Micro-Task Hub</span>
          </div>
        </div>
        <div className='topbar-user'>
          {userName ? <span>Welcome, {userName}</span> : <span>Loading...</span>}
          <button className='dashboard-power' title='Logout' onClick={handleLogout}>
            {'\u23FB'}
          </button>
        </div>
      </header>

      <div className='dashboard-body'>
        <aside className='dashboard-sidebar'>
          <div className='sidebar-title'>Menu</div>
          {menuLoading ? (
            <div className='sidebar-status'>Loading menu...</div>
          ) : menuItems.length > 0 ? (
            <nav className='sidebar-menu'>
              {menuItems.map((item, index) => (
                <button
                  type='button'
                  key={`${item.label || item.title || item.name || item.menu}-${index}`}
                  className='sidebar-link'
                  onClick={() => goTo(item)}
                >
                  <span className='sidebar-link-icon'>{renderIcon(item)}</span>
                  <span className='sidebar-link-text'>{renderLabel(item)}</span>
                </button>
              ))}
            </nav>
          ) : (
            <div className='sidebar-status sidebar-error'>{menuError || 'No menu items available.'}</div>
          )}
        </aside>

        <main className='dashboard-content'>
          <div className='content-title'>Content</div>
        </main>
      </div>
    </div>
  );
};

export default App;
