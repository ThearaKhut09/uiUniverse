import type { UIComponent, Category } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'All', icon: 'grid', count: 0 },
  { id: 'buttons', name: 'Buttons', icon: 'mouse-pointer-click', count: 0 },
  { id: 'cards', name: 'Cards', icon: 'credit-card', count: 0 },
  { id: 'inputs', name: 'Inputs', icon: 'text-cursor-input', count: 0 },
  { id: 'toggles', name: 'Toggle Switches', icon: 'toggle-left', count: 0 },
  { id: 'checkboxes', name: 'Checkboxes', icon: 'check-square', count: 0 },
  { id: 'radios', name: 'Radio Buttons', icon: 'circle-dot', count: 0 },
  { id: 'loaders', name: 'Loaders', icon: 'loader', count: 0 },
];

export const mockComponents: UIComponent[] = [
  {
    id: '1',
    name: 'Neon Glow Button',
    category: 'buttons',
    tags: ['neon', 'glow', 'hover', 'animated'],
    author: {
      name: 'DevMaster',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    },
    preview: `<button class="neon-button">Hover Me</button>`,
    html: `<button class="neon-button">
  Hover Me
</button>`,
    css: `.neon-button {
  background: transparent;
  border: 2px solid #00ff88;
  color: #00ff88;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.neon-button:hover {
  color: #000;
  background: #00ff88;
  box-shadow: 
    0 0 20px #00ff88,
    0 0 40px #00ff88,
    0 0 80px #00ff88;
  animation: neon-flicker 1.5s infinite alternate;
}

@keyframes neon-flicker {
  0%, 18%, 22%, 25%, 53%, 57%, 100% {
    text-shadow: 
      0 0 4px #00ff88,
      0 0 11px #00ff88,
      0 0 19px #00ff88,
      0 0 40px #00ff88;
  }
  
  20%, 24%, 55% {
    text-shadow: none;
  }
}`,
    likes: 42,
    createdAt: '2024-03-15'
  },
  {
    id: '2',
    name: 'Gradient Profile Card',
    category: 'cards',
    tags: ['gradient', 'profile', 'modern', 'glassmorphism'],
    author: {
      name: 'UIExpert',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b3fd?w=32&h=32&fit=crop&crop=face'
    },
    preview: `<div class="profile-card">
      <div class="profile-avatar">JS</div>
      <h3>Jane Smith</h3>
      <p>UI/UX Designer</p>
    </div>`,
    html: `<div class="profile-card">
  <div class="profile-avatar">JS</div>
  <h3 class="profile-name">Jane Smith</h3>
  <p class="profile-role">UI/UX Designer</p>
  <div class="profile-stats">
    <div class="stat">
      <span class="stat-value">124</span>
      <span class="stat-label">Projects</span>
    </div>
    <div class="stat">
      <span class="stat-value">2.3k</span>
      <span class="stat-label">Followers</span>
    </div>
  </div>
</div>`,
    css: `.profile-card {
  background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  width: 280px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}

.profile-avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  color: white;
  margin: 0 auto 1rem;
}

.profile-name {
  color: white;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.profile-role {
  color: rgba(255,255,255,0.7);
  margin-bottom: 2rem;
}

.profile-stats {
  display: flex;
  justify-content: space-between;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  color: white;
  font-size: 1.25rem;
  font-weight: bold;
}

.stat-label {
  color: rgba(255,255,255,0.6);
  font-size: 0.875rem;
}`,
    likes: 87,
    createdAt: '2024-03-14'
  },
  {
    id: '3',
    name: 'Animated Toggle Switch',
    category: 'toggles',
    tags: ['toggle', 'animated', 'switch', 'interactive'],
    author: {
      name: 'AnimationPro',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    preview: `<label class="toggle-switch">
      <input type="checkbox" />
      <span class="slider"></span>
    </label>`,
    html: `<label class="toggle-switch">
  <input type="checkbox" />
  <span class="slider"></span>
</label>`,
    css: `.toggle-switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 30px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  border-radius: 30px;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: 0 4px 15px rgba(238, 90, 36, 0.4);
}

.slider:before {
  position: absolute;
  content: "";
  height: 22px;
  width: 22px;
  left: 4px;
  bottom: 4px;
  background: white;
  border-radius: 50%;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
}

input:checked + .slider {
  background: linear-gradient(45deg, #00d2ff, #3a47d5);
  box-shadow: 0 4px 15px rgba(58, 71, 213, 0.4);
}

input:checked + .slider:before {
  transform: translateX(30px) scale(1.1);
  background: white;
}

.toggle-switch:hover .slider:before {
  box-shadow: 0 0 0 8px rgba(255,255,255,0.1);
}`,
    likes: 156,
    createdAt: '2024-03-13'
  },
  {
    id: '4',
    name: 'Floating Input Field',
    category: 'inputs',
    tags: ['input', 'floating', 'label', 'modern'],
    author: {
      name: 'FormMaster',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop&crop=face'
    },
    preview: `<div class="floating-input">
      <input type="text" placeholder=" " />
      <label>Enter your email</label>
    </div>`,
    html: `<div class="floating-input">
  <input type="text" id="email" placeholder=" " required />
  <label for="email">Enter your email</label>
</div>`,
    css: `.floating-input {
  position: relative;
  margin: 20px 0;
}

.floating-input input {
  width: 100%;
  padding: 15px 20px;
  border: 2px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  color: white;
  font-size: 16px;
  outline: none;
  transition: all 0.3s ease;
}

.floating-input label {
  position: absolute;
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
  color: rgba(255,255,255,0.6);
  font-size: 16px;
  pointer-events: none;
  transition: all 0.3s ease;
}

.floating-input input:focus {
  border-color: #3b82f6;
  background: rgba(59,130,246,0.1);
  box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
}

.floating-input input:focus + label,
.floating-input input:not(:placeholder-shown) + label {
  top: 0;
  left: 15px;
  transform: translateY(-50%);
  font-size: 12px;
  color: #3b82f6;
  background: #111827;
  padding: 0 5px;
}`,
    likes: 203,
    createdAt: '2024-03-12'
  },
  {
    id: '5',
    name: 'Pulsing Loader',
    category: 'loaders',
    tags: ['loader', 'pulse', 'animated', 'loading'],
    author: {
      name: 'LoadingGuru',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=32&h=32&fit=crop&crop=face'
    },
    preview: `<div class="pulsing-loader">
      <div class="pulse"></div>
      <div class="pulse"></div>
      <div class="pulse"></div>
    </div>`,
    html: `<div class="pulsing-loader">
  <div class="pulse"></div>
  <div class="pulse"></div>
  <div class="pulse"></div>
</div>`,
    css: `.pulsing-loader {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
}

.pulse {
  width: 12px;
  height: 12px;
  background: linear-gradient(45deg, #ff6b6b, #feca57);
  border-radius: 50%;
  animation: pulse-animation 1.5s infinite;
}

.pulse:nth-child(2) {
  animation-delay: 0.2s;
}

.pulse:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse-animation {
  0%, 40%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  20% {
    transform: scale(1.5);
    opacity: 0.8;
  }
}`,
    likes: 92,
    createdAt: '2024-03-11'
  }
];

// Update category counts
export const categoriesWithCounts = categories.map(category => ({
  ...category,
  count: category.id === 'all' 
    ? mockComponents.length 
    : mockComponents.filter(component => component.category === category.id).length
}));
