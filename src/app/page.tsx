"use client";

import { totalCents, formatPrice, groupItems, matchesSearch } from "./cart";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileText,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  Search,
  Minus,
  ShoppingBag,
  ShoppingCart,
  Store,
  Utensils,
  X,
} from "lucide-react";

const orders = [
  {
    id: "#1048",
    customer: "Mesa 12 · João Silva",
    items: "2 itens",
    total: "R$ 68,00",
    status: "Em preparo",
    tone: "orange",
  },
  {
    id: "#1047",
    customer: "Balcão · Ana Paula",
    items: "3 itens",
    total: "R$ 42,50",
    status: "Pronto",
    tone: "green",
  },
  {
    id: "#1046",
    customer: "Mesa 04 · Lucas Mendes",
    items: "1 item",
    total: "R$ 28,00",
    status: "Entregue",
    tone: "gray",
  },
  {
    id: "#1045",
    customer: "Delivery · Carla Souza",
    items: "5 itens",
    total: "R$ 126,90",
    status: "Em preparo",
    tone: "orange",
  },
];


const products = [
  {
    name: "Cheeseburger artesanal",
    category: "Lanches",
    priceCents: 3200,
    color: "#e9b949",
    emoji: "🍔",
  },
  {
    name: "Batata rústica",
    category: "Acompanhamentos",
    priceCents: 1800,
    color: "#d98252",
    emoji: "🍟",
  },
  {
    name: "Limonada da casa",
    category: "Bebidas",
    priceCents: 1200,
    color: "#b7c95d",
    emoji: "🍋",
  },
  {
    name: "Brownie com sorvete",
    category: "Sobremesas",
    priceCents: 2200,
    color: "#9c7059",
    emoji: "🍨",
  },
];
const navItems = [
  { label: "Visão geral", icon: LayoutDashboard },
  { label: "Pedidos", icon: ShoppingBag },
  { label: "PDV", icon: Store },
  { label: "Estoque", icon: Package, badge: "3", alert: true },
  { label: "Relatórios", icon: FileText },
];

export default function Home() {
  const [activeNav, setActiveNav] = useState("Visão geral");
  const [cart, setCart] = useState<(typeof products)[number][]>([]);
  const [showNotification, setShowNotification] = useState(false);
  const [receipt, setReceipt] = useState("");
  function addToCart(product: (typeof products)[number]) {
    setReceipt("");
    setCart((current) => [...current, product]);
  }
  const [query, setQuery] = useState("");
  const [sales, setSales] = useState<typeof orders>([]);
  const [showList, setShowList] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [detail, setDetail] = useState<(typeof orders)[number] | null>(null);
  const lines = groupItems(cart);
  const menu = products.filter(p => matchesSearch(query, p.name, p.category));
  const visibleOrders = [...sales, ...orders].filter(o =>
    matchesSearch(query, o.customer, o.id, o.items, o.status)
  );

  function navigate(label: string) {
    setMobileOpen(false);
    setActiveNav(label);
    document.getElementById(label === "Visão geral" ? "inicio" : label)?.focus();
  }

  function checkout() {
    if (!cart.length) return;
    const id = "#" + (1049 + sales.length);
    const total = formatPrice(totalCents(cart));
    const items = lines.map(({ product, quantity }) => quantity + " × " + product.name).join(", ");
    setSales([{ id, items, total, customer: "Balcão", status: "Em preparo", tone: "orange" }, ...sales]);
    setReceipt("Pedido " + id + " · " + total + " · Venda simulada");
    setQuery("");
    setCart([]);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Utensils size={19} strokeWidth={2.5} />
          </div>
          <div>
            <strong>
              mesa<span>+</span>
            </strong>
            <small>gestão food service</small>
          </div>
        </div>
        <div className="location-switcher">
          <div className="location-icon">
            <Store size={17} />
          </div>
          <div>
            <span>Unidade atual</span>
            <strong>Jardins · SP</strong>
          </div>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <nav className="main-nav" aria-label="Navegação principal">
          <p className="nav-label">OPERAÇÃO</p>
          {navItems.map(({ label, icon: Icon, badge, alert }) => (
            <button
              className={`nav-item ${activeNav === label ? "active" : ""}`}
              key={label}
              onClick={() => navigate(label)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && (
                <b className={alert ? "alert-badge" : "nav-badge"}>{badge}</b>
              )}
            </button>
          ))}
          <p className="nav-label second">GESTÃO</p>

        </nav>
        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-dot">?</div>
            <div>
              <strong>Precisa de ajuda?</strong>
              <span>Fale com nosso suporte</span>
            </div>
          </div>
          <div className="user-profile">
            <div className="avatar">RC</div>
            <div>
              <strong>Rafaela Costa</strong>
              <span>Administradora</span>
            </div>
            <ChevronDown size={15} className="muted-icon" />
          </div>
        </div>
      </aside>
      <section className="workspace">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            <span>Operação</span>
            <b>/</b>
            <strong>{activeNav}</strong>
          </div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                aria-label="Buscar pedido ou produto"
                placeholder="Buscar pedido, produto..."
              />
            </div>
            <button
              className="icon-button"
              aria-label="Notificações"
              onClick={() => setShowNotification(!showNotification)}
            >
              <Bell size={18} />
              <i />
            </button>
            {showNotification && (
              <div className="notification-popover">
                <strong>3 alertas de estoque</strong>
                <span>Tomate, queijo e pão brioche estão acabando.</span>
              </div>
            )}
            <div className="date-chip">
              <span className="live-dot" /> 24 de maio{" "}
              <ChevronDown size={14} />
            </div>
          </div>
        </header>
        {mobileOpen && <nav className="mobile-links" aria-label="Atalhos">
          {navItems.map(({label}) => <button key={label} onClick={() => navigate(label)}>{label}</button>)}
        </nav>}
        <div className="content" id="inicio" tabIndex={-1}>
          <div className="welcome-row">
            <div>
              <p className="eyebrow">SÁBADO, 24 DE MAIO DE 2025</p>
              <h1>
                Bom dia, Rafaela <span>👋</span>
              </h1>
              <p className="subtitle">
                Resumo do turno de sábado · Dados de demonstração
              </p>
            </div>
            <button className="primary-button" onClick={() => { setQuery(""); navigate("PDV"); }}>
              <Plus size={17} /> Novo pedido
            </button>
          </div>
          <section className="metrics-grid" aria-label="Indicadores do dia">
            <Metric
              icon={<CircleDollarSign />}
              label="Vendas do turno"
              value="R$ 4.286,50"
              change="18,4%"
              direction="up"
              caption="vs. ontem"
              color="yellow"
            />
            <Metric
              icon={<ShoppingBag />}
              label="Pedidos"
              value="86"
              change="12,1%"
              direction="up"
              caption="vs. ontem"
              color="orange"
            />
            <Metric
              icon={<Clock3 />}
              label="Ticket médio"
              value="R$ 49,84"
              change="3,2%"
              direction="up"
              caption="vs. ontem"
              color="green"
            />
            <Metric
              icon={<Package />}
              label="Itens em estoque"
              value="248"
              change="3 itens"
              direction="down"
              caption="atenção necessária"
              color="red"
            />
          </section>
          <div className="dashboard-grid">
            <section className="panel sales-panel" id="Relatórios" tabIndex={-1}>
              <PanelHeading title="Vendas da semana" />
              <div className="sales-summary">
                <strong>R$ 18.940,20</strong>
                <span className="positive">
                  <ArrowUpRight size={15} /> 14,8%
                </span>
                <small>vs. semana anterior</small>
              </div>
              <SalesChart />
            </section>
            <section className="panel channels-panel">
              <PanelHeading title="Pedidos por canal" />
              <div className="donut-area">
                <div className="donut">
                  <div>
                    <strong>86</strong>
                    <span>pedidos</span>
                  </div>
                </div>
                <div className="legend">
                  <Legend
                    color="#ef855d"
                    label="Salão"
                    value="42"
                    percent="49%"
                  />
                  <Legend
                    color="#e9b949"
                    label="Balcão"
                    value="27"
                    percent="31%"
                  />
                  <Legend
                    color="#6e9b86"
                    label="Delivery"
                    value="17"
                    percent="20%"
                  />
                </div>
              </div>
            </section>
          </div>
          <div className="lower-grid">
            <section className="panel orders-panel" id="Pedidos" tabIndex={-1}>
              <PanelHeading title="Pedidos recentes" />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>PEDIDO</th>
                      <th>CLIENTE / LOCAL</th>
                      <th>VALOR</th>
                      <th>STATUS</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {visibleOrders.length === 0 && <tr><td colSpan={5}>Nenhum pedido encontrado.</td></tr>}
                    {visibleOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <strong>{order.id}</strong>
                          <small>{order.items}</small>
                        </td>
                        <td>{order.customer}</td>
                        <td>
                          <strong>{order.total}</strong>
                        </td>
                        <td>
                          <span className={`status ${order.tone}`}>
                            <i />
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="row-menu" onClick={() => setDetail(order)}
                            aria-label={`Abrir ${order.id}`}
                          >
                            •••
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="panel stock-panel" id="Estoque" tabIndex={-1}>
              <PanelHeading title="Estoque em atenção" />
              <div className="stock-list">
                <StockItem
                  name="Pão brioche"
                  detail="12 un. restantes"
                  progress={22}
                  color="red"
                />
                <StockItem
                  name="Queijo cheddar"
                  detail="2,4 kg restantes"
                  progress={35}
                  color="orange"
                />
                <StockItem
                  name="Tomate italiano"
                  detail="3,1 kg restantes"
                  progress={48}
                  color="yellow"
                />
              </div>
              <button className="outline-button" aria-expanded={showList} onClick={() => setShowList(!showList)}>
                <Package size={16} /> {showList ? "Fechar lista" : "Lista de reposição"}
              </button>
              <fieldset className="restock" hidden={!showList}>
                  <legend>Separar para reposição</legend>
                  {["Pão brioche", "Queijo cheddar", "Tomate italiano"].map(name =>
                    <label key={name}><input type="checkbox" /> {name}</label>
                  )}
                </fieldset>
            </section>
          </div>
          <section className="panel pos-panel" id="PDV" tabIndex={-1}>
            <div className="pos-heading">
              <div>
                <p className="eyebrow">ATENDIMENTO RÁPIDO</p>
                <h2>
                  PDV <span>·</span> Novo pedido
                </h2>
              </div>
              <span className="open-status">
                <i /> Caixa aberto há 4h 12min
              </span>
            </div>
            <div className="pos-content">
              <div className="product-grid">
                {menu.length === 0 && <p>Nenhum produto encontrado.</p>}
                {menu.map((product) => (
                  <button
                    className="product-card"
                    key={product.name}
                    onClick={() => addToCart(product)}
                  >
                    <div
                      className="product-art"
                      style={{ backgroundColor: product.color }}
                    >
                      {product.emoji}
                    </div>
                    <div>
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                      <b>{formatPrice(product.priceCents)}</b>
                    </div>
                    <Plus className="product-plus" size={17} />
                  </button>
                ))}
              </div>
              <div className="cart-box">
                <div className="cart-header">
                  <strong>Pedido atual</strong>
                  <span>
                    {cart.length} {cart.length === 1 ? "item" : "itens"}
                  </span>
                </div>
                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <ShoppingCart size={20} />
                    <span>Adicione produtos ao pedido</span>
                  </div>
                ) : (
                  <div className="cart-items">
                    {lines.map(({ product, quantity }) => (
                      <div className="cart-item" key={product.name}>
                        <span>{product.name}<br />{formatPrice(product.priceCents * quantity)}</span>
                        <div className="stepper">
                          <button aria-label={"Diminuir " + product.name} onClick={() =>
                            setCart(current => current.toSpliced(current.indexOf(product), 1))}>
                            <Minus size={15} />
                          </button>
                          <strong>{quantity}</strong>
                          <button aria-label={"Adicionar " + product.name} onClick={() => addToCart(product)}>
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="cart-total">
                  <span>Total</span>
                  <strong>
                    {formatPrice(totalCents(cart))}
                  </strong>
                </div>
                <button
                  className="checkout-button"
                  onClick={checkout}
                  disabled={cart.length === 0}
                >
                  Simular venda <ArrowUpRight size={16} />
                </button>
                <div role="status">{receipt}</div>
              </div>
            </div>
          </section>
        </div>
      </section>
      {detail && (
        <dialog className="order-detail" aria-label={"Pedido " + detail.id}
          ref={el => { if (el && !el.open) el.showModal(); }} onClose={() => setDetail(null)}>
          <form method="dialog"><button aria-label="Fechar"><X size={18} /></button></form>
          <h2>Pedido {detail.id}</h2>
          <p>{detail.customer} · {detail.status}</p>
          <p>{detail.items}</p>
          <strong>{detail.total}</strong>
        </dialog>
      )}
    </main>
  );
}
function Metric({
  icon,
  label,
  value,
  change,
  direction,
  caption,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  direction: "up" | "down";
  caption: string;
  color: string;
}) {
  return (
    <div className="metric-card">
      <div className={`metric-icon ${color}`}>{icon}</div>
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      <div className={`metric-change ${direction}`}>
        {direction === "up" ? (
          <ArrowUpRight size={14} />
        ) : (
          <ArrowDownRight size={14} />
        )}{" "}
        {change} <small>{caption}</small>
      </div>
    </div>
  );
}
function PanelHeading({ title }: { title: string }) {
  return <div className="panel-heading"><h2>{title}</h2></div>;
}
function Legend({
  color,
  label,
  value,
  percent,
}: {
  color: string;
  label: string;
  value: string;
  percent: string;
}) {
  return (
    <div className="legend-item">
      <i style={{ backgroundColor: color }} />
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{percent}</small>
    </div>
  );
}
function StockItem({
  name,
  detail,
  progress,
  color,
}: {
  name: string;
  detail: string;
  progress: number;
  color: string;
}) {
  return (
    <div className="stock-item">
      <div className="stock-row">
        <div>
          <strong>{name}</strong>
          <span>{detail}</span>
        </div>
        <b>{progress}%</b>
      </div>
      <div className="progress">
        <i className={color} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
function SalesChart() {
  return (
    <div className="chart">
      <div className="chart-lines">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="chart-bars">
        {[45, 63, 52, 77, 69, 94, 82].map((height, index) => (
          <div className="bar-group" key={index}>
            <div
              className={`bar ${index === 5 ? "today" : ""}`}
              style={{ height: `${height}%` }}
            >
              {index === 5 && <span>R$ 4.286</span>}
              {index === 4 && <span>R$ 3.810</span>}
            </div>
            <small>
              {["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][index]}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
