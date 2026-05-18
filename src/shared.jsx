// Shared icons (lucide-like) and components
const I = {
  Dashboard: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>),
  User: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>),
  Activity: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>),
  Users: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>),
  Server: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="15" width="20" height="6" rx="1"/><circle cx="6" cy="6" r="0.5"/><circle cx="6" cy="18" r="0.5"/></svg>),
  Star: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>),
  Layers: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>),
  Doc: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>),
  Grid: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>),
  Clock: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>),
  Check: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polyline points="20 6 9 17 4 12"/></svg>),
  Refresh: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>),
  AlertTri: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>),
  Search: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>),
  Bell: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>),
  Plus: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>),
  Filter: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>),
  Arrow: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>),
  Shield: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>),
  Flame: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>),
  ChevR: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polyline points="9 18 15 12 9 6"/></svg>),
  Print: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>),
  Eye: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>),
  Down: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><polyline points="6 9 12 15 18 9"/></svg>),
  Lock: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>),
  Pkg: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>),
  Money: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ic" {...p}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>),
};

function Badge({ kind, children, dot }) {
  return <span className={`badge ${kind || ''}`}>{dot !== false && <span className="dot"></span>}{children}</span>;
}

function RolePill({ kind, children }) {
  return <span className={`role-pill ${kind || ''}`}>{children}</span>;
}

function StatCard({ tone='navy', label, value, sub, tag, tagKind='amber', link }) {
  return (
    <div className={`statcard ${tone}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      {sub && <div className="sub">{sub}</div>}
      {tag && <div className={`tag ${tagKind}`}>{tag}</div>}
      {link && <div className="link">{link} →</div>}
    </div>
  );
}

function ProgressBar({ value, tone='nav', thick }) {
  return <div className={`pbar ${thick ? 'thick' : ''} ${tone}`}><div style={{ width: `${value}%` }}></div></div>;
}

function Card({ title, sub, actions, children, pad }) {
  return (
    <div className="card">
      {(title || sub || actions) && (
        <div className="card-header">
          <div>
            {title && <h3>{title}</h3>}
            {sub && <div className="sub">{sub}</div>}
          </div>
          {actions && <div className="actions">{actions}</div>}
        </div>
      )}
      <div style={pad === false ? {} : null} className={pad === false ? '' : 'card-body'}>
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ title, sub, right }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {sub && <span className="sub">— {sub}</span>}
      <div style={{marginLeft:'auto'}}>{right}</div>
    </div>
  );
}

function Sparkline({ data, color='#475569', fill='#E2E8F0' }) {
  const w = 120, h = 36;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((d - min) / range) * h * 0.85 - 2;
    return `${x},${y}`;
  }).join(' ');
  const area = `0,${h} ${points} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="spark" preserveAspectRatio="none">
      <polygon points={area} fill={fill} opacity="0.4"/>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
}

Object.assign(window, { I, Badge, RolePill, StatCard, ProgressBar, Card, SectionTitle, Sparkline });

// ─────────────────────────────────────────────────────────────
// Global UI infrastructure: toast + modal + notifications
// ─────────────────────────────────────────────────────────────

// Toast — emit via window.toast('msg', kind, sub)
function ToastHost() {
  const [toasts, setToasts] = React.useState([]);
  React.useEffect(() => {
    window.toast = (text, kind='success', sub) => {
      const id = Math.random().toString(36).slice(2);
      setToasts(t => [...t, { id, text, kind, sub }]);
      setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3400);
    };
  }, []);
  return (
    <div className="toast-host">
      {toasts.map(t => {
        const icon = t.kind==='success' ? I.Check : t.kind==='error' ? I.AlertTri : t.kind==='warn' ? I.AlertTri : I.Activity;
        const Icon = icon;
        const color = t.kind==='success' ? '#34D399' : t.kind==='error' ? '#FCA5A5' : t.kind==='warn' ? '#FCD34D' : '#93C5FD';
        return (
          <div key={t.id} className={`toast ${t.kind}`}>
            <Icon style={{color}}/>
            <div>
              <div>{t.text}</div>
              {t.sub && <div className="meta-line">{t.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Modal — call window.openModal({title, sub, body, actions, danger})
function ModalHost() {
  const [m, setM] = React.useState(null);
  React.useEffect(() => {
    window.openModal = (cfg) => setM(cfg);
    window.closeModal = () => setM(null);
  }, []);
  if (!m) return null;
  const close = () => setM(null);
  return (
    <div className="modal-backdrop" onClick={(e) => { if (e.target.className === 'modal-backdrop') close(); }}>
      <div className="modal">
        <div className="modal-head">
          <div>
            <h3>{m.title}</h3>
            {m.sub && <div className="sub">{m.sub}</div>}
          </div>
          <div className="x" onClick={close}>×</div>
        </div>
        <div className="modal-body">{typeof m.body === 'function' ? m.body({ close }) : m.body}</div>
        {m.actions !== false && (
          <div className="modal-foot">
            <button className="btn" onClick={close}>Cancel</button>
            <button
              className={`btn ${m.danger ? 'danger' : 'gold'}`}
              onClick={() => { close(); if (m.onConfirm) m.onConfirm(); }}
            >
              {m.confirmText || 'Confirm'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Confirm helper
window.confirmAction = (cfg) => {
  window.openModal({
    title: cfg.title,
    sub: cfg.sub,
    body: cfg.body || <p style={{margin:0, color:'var(--text-2)'}}>{cfg.message || 'Are you sure you want to continue? This action will be permanently logged in the audit trail.'}</p>,
    confirmText: cfg.confirmText || 'Confirm',
    danger: cfg.danger,
    onConfirm: cfg.onConfirm
  });
};

// Notifications panel
const NOTIFS = [
  { kind:'red',   t:'APR-0142 overdue', d:'MLRO hire approval SLA breached. Auto-escalated to CEO.', m:'2h ago · Approvals' },
  { kind:'red',   t:'F02 still blocked', d:'KYC/AML Onboarding accountable owner still TBC.', m:'4h ago · Flows' },
  { kind:'amber', t:'L1-3LD acknowledgment requested', d:'Three Lines of Defence v3.0 — by EOD.', m:'5h ago · Documents' },
  { kind:'blue',  t:'New cascade detected', d:'VARA CRM Rev 4.2 — Step 1 of 9 opened.', m:'1d ago · Cascade' },
  { kind:'green', t:'Phase 1 item P1-04 verified', d:'Three Lines of Defence approved — gate progress 1/8.', m:'1d ago · Phases' },
];

function NotifPanel({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="notif-pop" onClick={(e) => e.stopPropagation()}>
      <div className="head">
        <h4>Notifications</h4>
        <span className="clr" onClick={() => { window.toast('All notifications marked read', 'info'); onClose(); }}>Mark all read</span>
      </div>
      {NOTIFS.map((n, i) => (
        <div className="notif-row" key={i} onClick={() => { window.toast('Opened ' + n.t, 'info'); onClose(); }}>
          <div className={`dot ${n.kind}`}></div>
          <div style={{flex:1}}>
            <div className="t">{n.t}</div>
            <div className="d">{n.d}</div>
            <div className="m">{n.m}</div>
          </div>
        </div>
      ))}
      <div className="foot" onClick={() => { onClose(); window.location.hash = '#/workspace'; }}>View all in My Workspace →</div>
    </div>
  );
}

// Search popover
const SEARCH_INDEX = [
  { g:'Flows',     id:'F02', label:'KYC / AML Onboarding',           route:'flow-detail' },
  { g:'Flows',     id:'F05', label:'Trade Order Execution',          route:'flows' },
  { g:'Flows',     id:'F14', label:'Treasury & Capital Adequacy',    route:'flows' },
  { g:'Documents', id:'L1-AML', label:'AML / CFT Policy',            route:'document-detail' },
  { g:'Documents', id:'L1-RAS', label:'Risk Appetite Statement',     route:'documents' },
  { g:'Documents', id:'L3-F02', label:'SOP — KYC / AML Onboarding',  route:'documents' },
  { g:'Approvals', id:'APR-0149', label:'L1 — Risk Appetite Statement v1.0', route:'approval-detail' },
  { g:'Approvals', id:'APR-0142', label:'Hire — MLRO appointment',   route:'approvals' },
  { g:'Risks',     id:'R-AML-01', label:'Undetected ML through onboarding', route:'risks' },
  { g:'Controls',  id:'C-K01', label:'Document authenticity check',  route:'controls' },
  { g:'Phases',    id:'P1-01', label:'Name MLRO',                    route:'phases' },
  { g:'Users',     id:'KT',     label:'Kasra Taghavi (CEO)',         route:'users' },
];

function SearchPop({ q, onSelect }) {
  if (!q || q.length < 1) return null;
  const lower = q.toLowerCase();
  const matches = SEARCH_INDEX.filter(x =>
    x.id.toLowerCase().includes(lower) || x.label.toLowerCase().includes(lower) || x.g.toLowerCase().includes(lower)
  ).slice(0, 12);
  const grouped = matches.reduce((a, x) => ({ ...a, [x.g]: [...(a[x.g] || []), x] }), {});
  return (
    <div className="search-pop">
      {Object.keys(grouped).length === 0 && (
        <div style={{padding:'18px 14px', color:'var(--text-3)', fontSize:12.5, textAlign:'center'}}>No results for "{q}"</div>
      )}
      {Object.entries(grouped).map(([g, items]) => (
        <div key={g}>
          <div className="group">{g.toUpperCase()}</div>
          {items.map((it, i) => (
            <div key={i} className="row" onClick={() => onSelect(it)}>
              <span className="mono-id" style={{minWidth:64}}>{it.id}</span>
              <span style={{flex:1, fontSize:12.5}}>{it.label}</span>
              <I.ChevR style={{color:'var(--text-3)'}}/>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { ToastHost, ModalHost, NotifPanel, SearchPop });
