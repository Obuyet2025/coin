// App shell — sidebar, header, hash router

const NAV = [
  { section: 'OVERVIEW', items: [
    { id: 'dashboard', label: 'Dashboard', icon: 'Dashboard' },
  ]},
  { section: 'FUNCTIONS', items: [
    { id: 'ceo',     label: 'CEO View',       icon: 'User' },
    { id: 'coo',     label: 'COO View',       icon: 'Activity' },
    { id: 'hr',      label: 'HR View',        icon: 'Users' },
    { id: 'cio',     label: 'CIO / CISO View', icon: 'Server' },
    { id: 'product', label: 'Product View',   icon: 'Star' },
  ]},
  { section: 'FRAMEWORK', items: [
    { id: 'flows',     label: 'Flow Inventory',    icon: 'Activity', count: 15 },
    { id: 'documents', label: 'Document Register', icon: 'Doc' },
    { id: 'raci',      label: 'RACI Matrix',       icon: 'Grid' },
    { id: 'phases',    label: 'Phase Tracker',     icon: 'Layers' },
  ]},
  { section: 'GOVERNANCE', items: [
    { id: 'approvals', label: 'Approvals & Requests', icon: 'Check', count: 3, countKind: 'red' },
    { id: 'cascade',   label: 'Regulatory Cascade',   icon: 'Refresh' },
    { id: 'risks',     label: 'Risk Register',        icon: 'Flame' },
    { id: 'controls',  label: 'Control Register',     icon: 'Shield' },
    { id: 'incidents', label: 'Incident Manager',     icon: 'AlertTri', count: 2, countKind: 'amber' },
  ]},
  { section: 'AUDIT & SYSTEM', items: [
    { id: 'audit',     label: 'Audit Trail',       icon: 'Lock' },
    { id: 'workspace', label: 'My Workspace',      icon: 'Pkg' },
    { id: 'users',     label: 'User Management',   icon: 'Users' },
  ]},
];

function useHashRoute() {
  const [hash, setHash] = React.useState(() => (window.location.hash || '#/dashboard').replace(/^#\/?/, '') || 'dashboard');
  React.useEffect(() => {
    const onHash = () => setHash((window.location.hash || '#/dashboard').replace(/^#\/?/, '') || 'dashboard');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return [hash, (id) => { window.location.hash = '#/' + id; }];
}

function Sidebar({ current, onNav }) {
  return (
    <aside className="nav">
      <div className="nav-brand">
        <div className="nav-logo">MC</div>
        <div className="nav-brand-text">
          <div className="name">McCoin VASP</div>
          <div className="sub">OPERATIONS PLATFORM</div>
        </div>
      </div>
      {NAV.map(group => (
        <React.Fragment key={group.section}>
          <div className="nav-section">{group.section}</div>
          {group.items.map(item => {
            const Icon = I[item.icon];
            return (
              <div
                key={item.id}
                className={`nav-item ${current === item.id ? 'active' : ''}`}
                onClick={() => onNav(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
                {item.count != null && (
                  <span className={`count ${item.countKind === 'amber' ? 'amber' : item.countKind === 'neutral' ? 'neutral' : ''}`}>{item.count}</span>
                )}
              </div>
            );
          })}
        </React.Fragment>
      ))}
      <div className="nav-spacer"></div>
      <div className="nav-user">
        <div className="nav-user-avatar">KT</div>
        <div className="nav-user-text">
          <div className="name">Kasra Taghavi</div>
          <div className="sub">CEO — McCoin VASP</div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, subtitle, search='Search flows, documents…', bell=true, print=true }) {
  const [q, setQ] = React.useState('');
  const [bellOpen, setBellOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);

  React.useEffect(() => {
    const close = () => { setBellOpen(false); setFocused(false); };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <div className="topbar" style={{position:'sticky'}}>
      <div className="topbar-title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="topbar-actions" onClick={(e) => e.stopPropagation()}>
        <div className="topbar-search" style={{padding:0, position:'relative'}}>
          <div style={{display:'flex', alignItems:'center', gap:8, padding:'6px 10px'}}>
            <I.Search style={{width:14, height:14}}/>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder={search}
              style={{
                border:'none', outline:'none', background:'transparent',
                fontFamily:'inherit', fontSize:12, color:'var(--text)',
                flex:1, padding:0,
              }}
            />
            {q && <span style={{cursor:'pointer', color:'var(--text-3)'}} onClick={() => setQ('')}>×</span>}
          </div>
        </div>
        {focused && q && (
          <SearchPop q={q} onSelect={(it) => {
            setQ(''); setFocused(false);
            window.location.hash = '#/' + it.route;
            window.toast(`Opened ${it.id} — ${it.label}`, 'info');
          }}/>
        )}

        {bell && (
          <div className="icon-btn" onClick={(e) => { e.stopPropagation(); setBellOpen(!bellOpen); }} style={{cursor:'pointer'}}>
            <I.Bell />
            <span className="dot"></span>
          </div>
        )}
        <NotifPanel open={bellOpen} onClose={() => setBellOpen(false)}/>

        {print && (
          <div className="icon-btn" onClick={() => window.print()} style={{cursor:'pointer'}} title="Print this page">
            <I.Print />
          </div>
        )}
      </div>
    </div>
  );
}

// Floating page index (useful for review)
function PageSwitcher({ current, onNav }) {
  const all = NAV.flatMap(g => g.items.map(i => ({ ...i, group: g.section })));
  return (
    <div className="page-switcher">
      <div className="ph">PAGE INDEX · {all.length} VIEWS</div>
      {NAV.map(g => (
        <React.Fragment key={g.section}>
          <div className="ph" style={{color:'#6E7681', fontSize:9}}>{g.section}</div>
          {g.items.map(it => (
            <a key={it.id} className={`lk ${current === it.id ? 'on' : ''}`} onClick={() => onNav(it.id)}>{it.label}</a>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}

Object.assign(window, { NAV, Sidebar, Topbar, PageSwitcher, useHashRoute });
