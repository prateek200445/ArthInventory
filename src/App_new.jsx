import { useState } from 'react';
import ForecastDashboard from './components/ForecastDashboard';
import RetrainDashboard from './components/RetrainDashboard';
import TariffAnalyzer from './components/TariffAnalyzer';
import {
  Activity,
  Bell,
  Bot,
  Brain,
  DollarSign,
  ExternalLink,
  Globe,
  IndianRupee,
  Layout,
  LineChart,
  MessageCircle,
  Package,
  Search,
  Send,
  Settings,
  Sparkles,
  TrendingUp,
  User,
  Wrench,
} from 'lucide-react';
import './App_new.css';

export const API = {
  forecast: {
    base: 'https://ai-inventory-backend-5f1h.onrender.com',
    forecast: 'https://ai-inventory-backend-5f1h.onrender.com/forecast',
    retrain: 'https://ai-inventory-backend-5f1h.onrender.com/retrain',
    modelStatus: 'https://ai-inventory-backend-5f1h.onrender.com/model/status',
    plot: 'https://ai-inventory-backend-5f1h.onrender.com/plot',
    health: 'https://ai-inventory-backend-5f1h.onrender.com/health',
    products: 'https://ai-inventory-backend-5f1h.onrender.com/dataset/products',
  },
  tariff: {
    base: 'https://tarrif-api.onrender.com',
    analyze: 'https://tarrif-api.onrender.com/analyze-tariff',
    health: 'https://tarrif-api.onrender.com/health',
  },
};

function App() {
  const [activeTab, setActiveTab] = useState('forecast');
  const [healthStatus, setHealthStatus] = useState({ forecast: null, tariff: null });

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: Activity },
    { id: 'forecast', name: 'Forecast', icon: TrendingUp },
    { id: 'tariff', name: 'Tariff Analyzer', icon: DollarSign },
    { id: 'price-prediction', name: 'Price Prediction', icon: IndianRupee, external: true, url: 'https://product-price-prediction-27fv.onrender.com' },
    { id: 'country-pricing', name: 'Country Pricing', icon: Globe, external: true, url: 'https://country-based-prediction-3.onrender.com' },
    { id: 'inventory-assistant', name: 'Inventory Assistant', icon: MessageCircle, external: true, url: 'https://chatbot-ai-inventory.onrender.com/' },
    { id: 'retrain', name: 'Model Training', icon: Wrench },
    { id: 'inventory-sarthi', name: 'Inventory Sarthi', icon: Layout, external: true, url: 'https://9000-firebase-studio-1759539918975.cluster-owzhzna3l5cj6tredjpnwucna4.cloudworkstations.dev/dashboard' },
  ];

  const kpis = [
    { label: 'Total Inventory', value: '1.2M', meta: 'Items', icon: Package },
    { label: 'Forecast Accuracy', value: '94.5%', meta: '', icon: Sparkles },
    { label: 'Active Products', value: '8.5K', meta: '', icon: Activity },
    { label: 'Revenue Prediction', value: '$12M', meta: 'Q3', icon: DollarSign },
  ];

  const assistantMessages = [
    { role: 'user', text: 'Auraa: Needs one at NE region of SKU-2301?' },
    { role: 'bot', text: 'Aura: I recommend increasing stock of SKU-2301 in the NE region. Need details?' },
  ];

  const renderWorkbench = () => {
    if (activeTab === 'forecast' || activeTab === 'dashboard') {
      return (
        <ForecastDashboard
          onHealthChange={(status) =>
            setHealthStatus((prev) => ({ ...prev, forecast: status }))
          }
        />
      );
    }

    if (activeTab === 'retrain') {
      return <RetrainDashboard />;
    }

    if (activeTab === 'tariff') {
      return (
        <TariffAnalyzer
          onHealthChange={(status) => setHealthStatus((prev) => ({ ...prev, tariff: status }))}
        />
      );
    }

    const tab = tabs.find((item) => item.id === activeTab);
    if (tab?.external) {
      return (
        <div className="external-placeholder">
          <h3>{tab.name}</h3>
          <p>This feature opens in a dedicated app window.</p>
          <a href={tab.url} target="_blank" rel="noopener noreferrer" className="open-link-btn">
            Open {tab.name}
            <ExternalLink size={16} />
          </a>
        </div>
      );
    }

    return (
      <div className="external-placeholder">
        <h3>Settings</h3>
        <p>Settings panel can be connected to your backend preferences here.</p>
      </div>
    );
  };

  return (
    <div className="aura-root">
      <div className="aura-background-shape aura-shape-one" />
      <div className="aura-background-shape aura-shape-two" />

      <aside className="aura-sidebar">
        <div className="brand-block">
          <div className="brand-mark">
            <Brain size={24} />
          </div>
          <div>
            <h1>Arth Inventory</h1>
            <p>AI operations</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id || (tab.id === 'dashboard' && activeTab === 'forecast');

            if (tab.external) {
              return (
                <a key={tab.id} href={tab.url} target="_blank" rel="noopener noreferrer" className="nav-link">
                  <Icon size={18} />
                  <span>{tab.name}</span>
                  <ExternalLink size={14} className="nav-link-out" />
                </a>
              );
            }

            return (
              <button
                key={tab.id}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id === 'dashboard' ? 'forecast' : tab.id)}
              >
                <Icon size={18} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-foot">
          <button className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      <main className="aura-main">
        <header className="aura-topbar">
          <label className="search-box" htmlFor="inventory-search">
            <Search size={16} />
            <input id="inventory-search" type="text" placeholder="Search" />
          </label>

          <div className="topbar-right">
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="notif-badge">1</span>
            </button>
            <button className="profile-chip">
              <div className="avatar-circle">
                <User size={16} />
              </div>
              <div>
                <strong>Ava Thompson</strong>
                <small>Operations Lead</small>
              </div>
            </button>
          </div>
        </header>

        <section className="kpi-grid">
          {kpis.map((item) => {
            const Icon = item.icon;
            return (
              <article className="metric-card" key={item.label}>
                <div>
                  <p>{item.label}</p>
                  <h2>{item.value}</h2>
                  <small>{item.meta}</small>
                </div>
                <span className="metric-icon">
                  <Icon size={18} />
                </span>
              </article>
            );
          })}
        </section>

        <section className="hero-grid">
          <article className="panel-card chart-card">
            <div className="card-head">
              <h3>Sales Forecast</h3>
              <span className="legend-dot">Historical • Predicted</span>
            </div>
            <svg viewBox="0 0 420 150" className="line-svg" role="img" aria-label="Sales forecast chart">
              <polyline points="0,135 70,95 140,88 210,92 280,72 350,58 420,44" />
            </svg>
            <div className="axis-labels">
              <span>Jan</span>
              <span>Sep</span>
              <span>Nov</span>
              <span>Apr</span>
              <span>May</span>
            </div>
          </article>

          <article className="panel-card chart-card">
            <div className="card-head">
              <h3>AI Demand Prediction</h3>
              <span className="legend-dot">Confidence</span>
            </div>
            <svg viewBox="0 0 420 150" className="line-svg two" role="img" aria-label="AI demand prediction chart">
              <polyline points="0,130 60,98 120,78 180,70 240,80 300,58 360,54 420,52" />
            </svg>
            <div className="axis-labels">
              <span>Jan</span>
              <span>Sep</span>
              <span>Nov</span>
              <span>Apr</span>
              <span>May</span>
            </div>
          </article>

          <article className="panel-card assistant-card">
            <div className="card-head">
              <h3>AI Inventory Assistant</h3>
              <Bot size={18} />
            </div>
            <div className="assistant-messages">
              {assistantMessages.map((msg, idx) => (
                <p key={`${msg.role}-${idx}`} className={`bubble ${msg.role}`}>
                  {msg.text}
                </p>
              ))}
            </div>
            <div className="assistant-input">
              <input type="text" placeholder="Type a message..." />
              <button aria-label="Send message">
                <Send size={14} />
              </button>
            </div>
          </article>
        </section>

        <section className="panel-card filters-card">
          <div className="card-head">
            <h3>Forecast Panel</h3>
          </div>
          <div className="filters-grid">
            <label>
              <span>Forecast Days</span>
              <input type="range" min="0" max="30" defaultValue="15" />
              <small className="range-marks"><em>0 days</em><em>30 days</em></small>
            </label>
            <label>
              <span>Product</span>
              <select defaultValue="Product">
                <option>Product</option>
                <option>P001</option>
                <option>P002</option>
              </select>
            </label>
            <label>
              <span>Category</span>
              <select defaultValue="Category">
                <option>Category</option>
                <option>Electronics</option>
                <option>Fashion</option>
              </select>
            </label>
            <label>
              <span>Region</span>
              <select defaultValue="Region">
                <option>Region</option>
                <option>NE</option>
                <option>KG</option>
              </select>
            </label>
            <label>
              <span>Price Range</span>
              <input type="range" min="0" max="10000" defaultValue="2500" />
              <small className="range-marks"><em>0</em><em>10 000</em></small>
            </label>
            <label>
              <span>Discount %</span>
              <input type="number" defaultValue="0" />
            </label>
          </div>
        </section>

        <section className="triple-grid">
          <article className="panel-card mini-chart">
            <div className="card-head">
              <h3>Forecast Trend</h3>
              <LineChart size={16} />
            </div>
            <svg viewBox="0 0 320 120" className="line-svg" role="img" aria-label="Forecast trend chart">
              <polyline points="0,105 40,78 80,92 120,66 160,84 200,48 240,68 280,44 320,30" />
            </svg>
            <div className="axis-labels">
              <span>200</span>
              <span>300</span>
              <span>400</span>
              <span>500</span>
              <span>700</span>
            </div>
          </article>

          <article className="panel-card heatmap-card">
            <div className="card-head">
              <h3>Demand Heatmap</h3>
            </div>
            <div className="heatmap-grid" role="img" aria-label="Demand heatmap matrix">
              {Array.from({ length: 16 }).map((_, idx) => (
                <span key={idx} />
              ))}
            </div>
          </article>

          <article className="panel-card table-card">
            <div className="card-head">
              <h3>Product Performance</h3>
            </div>
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Predicted Demand</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SKU-2301</td>
                  <td>1.20M</td>
                  <td className="good">88.05</td>
                </tr>
                <tr>
                  <td>SKU-2302</td>
                  <td>1.08M</td>
                  <td className="good">84.91</td>
                </tr>
                <tr>
                  <td>SKU-2310</td>
                  <td>0.94M</td>
                  <td className="warn">79.44</td>
                </tr>
              </tbody>
            </table>
          </article>
        </section>

        <section className="workbench-card">
          <div className="workbench-head">
            <h3>Live Module Workbench</h3>
            <div className="status-stack">
              <span className={`status-chip ${healthStatus.forecast === 'online' ? 'online' : ''}`}>Forecast API</span>
              <span className={`status-chip ${healthStatus.tariff === 'online' ? 'online' : ''}`}>Tariff API</span>
            </div>
          </div>
          <div className="workbench-body">{renderWorkbench()}</div>
        </section>
      </main>
    </div>
  );
}

export default App;
