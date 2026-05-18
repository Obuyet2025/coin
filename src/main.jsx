// Router + mount

function App() {
  const [route, setRoute] = useHashRoute();

  const pages = {
    dashboard:        { active:'dashboard', el: <Dashboard /> },
    ceo:              { active:'ceo',       el: <CEOView /> },
    coo:              { active:'coo',       el: <COOView /> },
    hr:               { active:'hr',        el: <HRView /> },
    cio:              { active:'cio',       el: <CIOView /> },
    product:          { active:'product',   el: <ProductView /> },
    flows:            { active:'flows',     el: <Flows /> },
    'flow-detail':    { active:'flows',     el: <FlowDetail /> },
    documents:        { active:'documents', el: <Documents /> },
    'document-detail':{ active:'documents', el: <DocumentDetail /> },
    raci:             { active:'raci',      el: <RACI /> },
    phases:           { active:'phases',    el: <Phases /> },
    approvals:        { active:'approvals', el: <Approvals /> },
    'approval-detail':{ active:'approvals', el: <ApprovalDetail /> },
    risks:            { active:'risks',     el: <Risks /> },
    controls:         { active:'controls',  el: <Controls /> },
    cascade:          { active:'cascade',   el: <Cascade /> },
    incidents:        { active:'incidents', el: <Incidents /> },
    audit:            { active:'audit',     el: <Audit /> },
    workspace:        { active:'workspace', el: <Workspace /> },
    users:            { active:'users',     el: <UsersPage /> },
  };

  const current = pages[route] || pages.dashboard;
  const onNav = (id) => setRoute(id);

  // Extra page-index quick links (incl detail pages)
  const all = [
    ...NAV.flatMap(g => g.items.map(i => ({ id: i.id, label: i.label, group: g.section }))),
  ];

  return (
    <div className="app">
      <Sidebar current={current.active} onNav={onNav} />
      <main className="main">
        {current.el}
      </main>
      <PageSwitcherFull current={route} onNav={onNav} all={all}/>
      <ToastHost />
      <ModalHost />
    </div>
  );
}

function PageSwitcherFull({ current, onNav, all }) {
  const [open, setOpen] = React.useState(false);
  const details = [
    { id:'flow-detail',     label:'↳ Flow detail (F02)',     group:'FRAMEWORK' },
    { id:'document-detail', label:'↳ Document detail (L1-AML)', group:'FRAMEWORK' },
    { id:'approval-detail', label:'↳ Approval detail (APR-0149)', group:'GOVERNANCE' },
  ];
  const combined = [...all, ...details];
  const grouped = combined.reduce((a, x) => { (a[x.group] = a[x.group] || []).push(x); return a; }, {});

  if (!open) {
    return (
      <div style={{position:'fixed', bottom:18, right:18, zIndex:50}}>
        <button
          onClick={() => setOpen(true)}
          className="btn"
          style={{background:'#0D1117', color:'#fff', border:'1px solid #1F2630', boxShadow:'0 6px 18px rgba(0,0,0,0.25)', padding:'9px 14px'}}
        >
          <I.Grid style={{width:14, height:14}}/> Page index · {combined.length} views
        </button>
      </div>
    );
  }

  return (
    <div className="page-switcher">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'4px 8px 8px'}}>
        <div className="ph" style={{padding:0}}>PAGE INDEX</div>
        <a className="lk" style={{padding:'2px 8px', fontSize:11}} onClick={() => setOpen(false)}>Hide ×</a>
      </div>
      {Object.entries(grouped).map(([group, items]) => (
        <React.Fragment key={group}>
          <div className="ph" style={{color:'#6E7681', fontSize:9}}>{group}</div>
          {items.map(it => (
            <a key={it.id} className={`lk ${current === it.id ? 'on' : ''}`} onClick={() => onNav(it.id)}>{it.label}</a>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
