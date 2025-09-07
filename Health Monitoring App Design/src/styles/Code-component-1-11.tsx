/* Neumorphic Design System */
:root {
  --neuro-bg: #E0E5EC;
  --neuro-bg-alt: #F0F0F3;
  --neuro-shadow-light: rgba(255, 255, 255, 0.8);
  --neuro-shadow-dark: rgba(174, 174, 192, 0.4);
  --neuro-shadow-dark-alt: rgba(0, 0, 0, 0.2);
  --neuro-accent-blue: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --neuro-accent-purple: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --neuro-accent-green: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --neuro-text-primary: #333;
  --neuro-text-secondary: #666;
  --neuro-text-muted: #999;
}

.neuro-container {
  background: var(--neuro-bg);
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif;
}

.neuro-card {
  background: var(--neuro-bg);
  border-radius: 24px;
  box-shadow: 
    8px 8px 20px var(--neuro-shadow-dark),
    -8px -8px 20px var(--neuro-shadow-light);
  border: none;
}

.neuro-card-inset {
  background: var(--neuro-bg);
  border-radius: 24px;
  box-shadow: 
    inset 4px 4px 12px var(--neuro-shadow-dark),
    inset -4px -4px 12px var(--neuro-shadow-light);
}

.neuro-button {
  background: var(--neuro-bg);
  border-radius: 16px;
  box-shadow: 
    4px 4px 12px var(--neuro-shadow-dark),
    -4px -4px 12px var(--neuro-shadow-light);
  border: none;
  transition: all 0.2s ease;
}

.neuro-button:active {
  box-shadow: 
    inset 2px 2px 8px var(--neuro-shadow-dark),
    inset -2px -2px 8px var(--neuro-shadow-light);
}

.neuro-circle {
  border-radius: 50%;
  box-shadow: 
    6px 6px 16px var(--neuro-shadow-dark),
    -6px -6px 16px var(--neuro-shadow-light);
}

.neuro-progress-ring {
  border-radius: 50%;
  background: var(--neuro-bg);
  box-shadow: 
    inset 6px 6px 12px var(--neuro-shadow-dark),
    inset -6px -6px 12px var(--neuro-shadow-light);
}

.gradient-text {
  background: var(--neuro-accent-blue);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ff4757;
  box-shadow: 0 0 12px rgba(255, 71, 87, 0.6);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.1); }
}

.tab-bar {
  background: var(--neuro-bg);
  box-shadow: 
    0 -8px 20px var(--neuro-shadow-dark),
    0 -8px 20px var(--neuro-shadow-light);
}

.tab-button {
  background: transparent;
  border: none;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.tab-button.active {
  background: var(--neuro-bg);
  box-shadow: 
    inset 3px 3px 8px var(--neuro-shadow-dark),
    inset -3px -3px 8px var(--neuro-shadow-light);
}