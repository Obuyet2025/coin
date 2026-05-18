// Governance: RACI Matrix, Phase Tracker, Approvals, Approval Detail

const RACI_FLOWS = [
  ['F01','Customer Acquisition & Marketing',         {CEO:'I',COO:'A',MLRO:'C',CISO:'I',CFO:'I'}],
  ['F02','KYC / AML Onboarding',                     {CEO:'I',COO:'I',MLRO:'A',CISO:'C',CFO:'I'}],
  ['F03','Suitability & Appropriateness',            {CEO:'I',COO:'C',MLRO:'A',CISO:'I',CFO:'I'}],
  ['F04','Account Activation & Whitelisting',        {CEO:'I',COO:'C',MLRO:'A',CISO:'C',CFO:'I'}],
  ['F05','Trade Order Execution',                    {CEO:'I',COO:'A',MLRO:'C',CISO:'C',CFO:'I'}],
  ['F06','Deposit & Withdrawal',                     {CEO:'I',COO:'C',MLRO:'C',CISO:'C',CFO:'A'}],
  ['F07','Travel Rule Verification',                 {CEO:'I',COO:'I',MLRO:'A',CISO:'C',CFO:'I'}],
  ['F08','Customer Support & Complaints',            {CEO:'I',COO:'A',MLRO:'I',CISO:'I',CFO:'I'}],
  ['F09','Account Refresh & Offboarding',            {CEO:'I',COO:'C',MLRO:'A',CISO:'I',CFO:'I'}],
  ['F10','Regulatory Reporting — STR',               {CEO:'I',COO:'I',MLRO:'A',CISO:'I',CFO:'I'}],
  ['F11','Compliance Monitoring & Alerts',           {CEO:'I',COO:'I',MLRO:'A',CISO:'C',CFO:'I'}],
  ['F12','Risk Assessment — EWRA & BRA',             {CEO:'C',COO:'C',MLRO:'A',CISO:'C',CFO:'C'}],
  ['F13','Tech Incident & Cyber Response',           {CEO:'I',COO:'C',MLRO:'I',CISO:'A',CFO:'I'}],
  ['F14','Treasury & Capital Adequacy',              {CEO:'C',COO:'I',MLRO:'I',CISO:'I',CFO:'A'}],
  ['F15','HR — Staff Lifecycle',                     {CEO:'I',COO:'C',MLRO:'C',CISO:'C',CFO:'C'}],
];

function RACI() {
  return (
    <>
      <Topbar title="RACI Matrix" subtitle="Accountability across all 15 critical flows — single named Accountable per flow" />
      <div className="content">
        <div className="grid gx-4" style={{marginBottom:14}}>
          <StatCard tone="navy"  label="ACCOUNTABLE OWNERS" value="6" sub="of 7 senior roles"/>
          <StatCard tone="red"   label="VACANT — A" value="6 flows" sub="MLRO seat needed" tag="F02,F04,F07,F09,F10,F11" tagKind="red"/>
          <StatCard tone="green" label="SoD COMPLIANT" value="15/15" sub="no creator=approver"/>
          <StatCard tone="amber" label="LAST CONFIRMED" value="42d ago" sub="Annual confirmation due"/>
        </div>

        <Card pad={false}>
          <div style={{padding:'10px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:14, alignItems:'center'}}>
            <div style={{display:'flex', gap:14, alignItems:'center', fontSize:11}}>
              <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:16, height:16, background:'#DBEAFE', color:'#1E40AF', borderRadius:3, display:'grid', placeItems:'center', fontWeight:700, fontSize:10}}>R</span> Responsible</span>
              <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:16, height:16, background:'#FEE2E2', color:'#B91C1C', borderRadius:3, display:'grid', placeItems:'center', fontWeight:700, fontSize:10}}>A</span> Accountable</span>
              <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:16, height:16, background:'#FEF3C7', color:'#B45309', borderRadius:3, display:'grid', placeItems:'center', fontWeight:700, fontSize:10}}>C</span> Consulted</span>
              <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:16, height:16, background:'#E2E8F0', color:'#475569', borderRadius:3, display:'grid', placeItems:'center', fontWeight:700, fontSize:10}}>I</span> Informed</span>
            </div>
            <div style={{marginLeft:'auto', display:'flex', gap:8}}>
              <button className="btn sm" onClick={() => window.toast('RACI matrix exported · 15 flows', 'success', 'Watermarked · audit log written')}><I.Print style={{width:12,height:12}}/> Export</button>
              <button className="btn sm primary" onClick={() => window.confirmAction({
                title: 'Confirm RACI for all 15 flows?',
                sub: 'Annual confirmation cycle — required by VARA inspector.',
                message: 'You attest the RACI assignments are accurate as of today. Vacant Accountable owners will remain flagged as blockers.',
                confirmText: 'Confirm RACI',
                onConfirm: () => window.toast('RACI confirmed for all 15 flows', 'success', 'Next cycle: May 18, 2027')
              })}><I.Refresh style={{width:12,height:12}}/> Confirm RACI</button>
            </div>
          </div>
          <div className="raci-tbl">
            <div className="head">FLOW</div>
            {['CEO','COO','MLRO','CISO','CFO'].map(r => <div className="head center" key={r}>{r}</div>)}
            {RACI_FLOWS.map(([id, name, raci]) => (
              <React.Fragment key={id}>
                <div className="flow-cell">
                  <div className="id">{id}</div>
                  <div className="name">{name}</div>
                </div>
                {['CEO','COO','MLRO','CISO','CFO'].map(r => (
                  <div key={r} className={`x ${raci[r]}`}>{raci[r]}</div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </Card>

        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="Accountable Owner Panel" sub="One named individual per role · SoD enforced" pad={false}>
            {[
              ['CEO','Kasra Taghavi','5 flows','green'],
              ['COO','Yasmin Riahi','3 flows','green'],
              ['MLRO','— vacant —','6 flows','red'],
              ['CISO','— vacant —','1 flow','red'],
              ['CFO','Omar Demir','1 flow','green'],
            ].map(([role, name, n, k], i) => (
              <div className="hover-row" key={i}>
                <RolePill kind={role.toLowerCase()==='ceo'?'ceo':role.toLowerCase()==='coo'?'coo':role==='MLRO'||role==='CFO'?'compliance':'cio'}>{role}</RolePill>
                <div style={{flex:1, fontSize:12.5, color: name.includes('vacant') ? 'var(--status-red)' : 'var(--text)'}}>{name}</div>
                <div className="meta">{n}</div>
                <Badge kind={k}>{k==='green'?'Active':'Vacant'}</Badge>
              </div>
            ))}
          </Card>

          <Card title="Segregation of Duties — exceptions" sub="DB-enforced · no exceptions found this audit cycle" pad={false}>
            <div style={{padding:24, textAlign:'center'}}>
              <div style={{width:60, height:60, borderRadius:'50%', background:'#F0FDF4', color:'var(--status-green)', display:'grid', placeItems:'center', margin:'0 auto 12px'}}>
                <I.Check style={{width:28, height:28}}/>
              </div>
              <div style={{fontWeight:600, fontSize:14}}>0 SoD violations</div>
              <div className="meta" style={{marginTop:4, maxWidth:340, margin:'4px auto 0'}}>
                Creator ≠ Approver on every active object. MLRO approval is non-delegable on AML/CFT documents. Risk owners cannot self-close exceptions.
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

const PHASES = [
  {
    n:1, name:'Foundation', items:[
      ['P1-01','Name MLRO',                     'Management','Pending','—','red'],
      ['P1-02','Name CISO',                     'Management','Pending','—','red'],
      ['P1-03','Confirm Implementation Owner',  'Management','Pending','—','red'],
      ['P1-04','Approve Three Lines of Defence',  'Management','Done','K. Taghavi','green'],
      ['P1-05','Draft Risk Appetite Statement', 'Compliance','In Progress','MLRO','amber'],
      ['P1-06','Charter Board Risk Committee',  'Management','Pending','CEO','amber'],
      ['P1-07','Confirm calendar dates · 15 flows','COO','Pending','COO','amber'],
      ['P1-08','Sign engagement letter — UHY James','Compliance','Pending','CEO','amber'],
    ]
  },
  {
    n:2, name:'Operational Architecture Mapping', items:[
      ['P2-01','Approve Op Policies (L2 × 15)','COO','Pending','COO','amber'],
      ['P2-02','Draft 15 SOPs (L3)','COO','Pending','COO','amber'],
      ['P2-03','Approve RACI for 15 flows','Management','Pending','CEO','amber'],
      ['P2-04','HR — role cards for 24 positions','HR','In Progress','HR','blue'],
      ['P2-05','HR — onboarding workflow operational','HR','Pending','HR','amber'],
      ['P2-06','HR — succession plan documented','HR','Pending','HR','amber'],
      ['P2-07','CIO — system architecture diagram','CIO','Pending','CIO','amber'],
      ['P2-08','CIO — access matrix operational','CIO','Pending','CIO','amber'],
      ['P2-09','Compliance — alert taxonomy','Compliance','Pending','MLRO','amber'],
      ['P2-10','Compliance — RBA framework approved','Compliance','Pending','MLRO','amber'],
      ['P2-11','Compliance — Travel Rule technical doc','Compliance','Pending','MLRO','amber'],
      ['P2-12','Compliance — KYT alert handling SOP','Compliance','Pending','MLRO','amber'],
    ]
  },
  {
    n:3, name:'Policies & Procedures', items:[
      ['P3-01','All 9 L1 Policies approved by Board','Compliance','Pending','Board','amber'],
      ['P3-02','All 15 L2 Policies approved','Compliance','Pending','CEO','amber'],
      ['P3-03','All 15 SOPs approved','COO','Pending','COO','amber'],
      ['P3-04','All 8 Work Instructions approved','COO','Pending','COO','amber'],
      ['P3-05','Mandatory acknowledgment campaign','HR','Pending','HR','amber'],
    ]
  },
  {
    n:4, name:'Controls, KPI & Risk Monitoring', items:[
      ['P4-01','Risk Register fully populated','Compliance','Pending','MLRO','amber'],
      ['P4-02','Control Register fully populated','Compliance','Pending','MLRO','amber'],
    ]
  },
  {
    n:5, name:'Continuous Improvement', items:[
      ['P5-01','Lessons Learned register established','COO','Pending','COO','amber'],
    ]
  }
];

function Phases() {
  const [tag, setTag] = React.useState('all');
  const [open, setOpen] = React.useState(1);
  const [items, setItems] = React.useState(() => PHASES.map(p => ({...p, items: p.items.map(it => [...it])})));

  const cycle = (pIdx, iIdx) => {
    setItems(prev => {
      const next = prev.map(p => ({...p, items: p.items.map(it => [...it])}));
      const it = next[pIdx].items[iIdx];
      const cur = it[3];
      const nextStatus = cur === 'Pending' ? 'In Progress' : cur === 'In Progress' ? 'Done' : 'Pending';
      const tone = nextStatus === 'Done' ? 'green' : nextStatus === 'In Progress' ? 'amber' : 'amber';
      it[3] = nextStatus;
      it[5] = tone;
      window.toast(`${it[0]} → ${nextStatus}`, nextStatus === 'Done' ? 'success' : 'info', nextStatus === 'Done' ? 'Awaiting phase-owner verification' : 'Status updated · audit log written');
      return next;
    });
  };

  return (
    <>
      <Topbar title="Phase Tracker" subtitle="54 phase-gated deliverables · gate-locked progression · role-filterable" />
      <div className="content">
        <div className="grid g-stat">
          {items.map((p, i) => {
            const done = p.items.filter(it => it[3]==='Done').length;
            const total = p.items.length;
            const pct = Math.round(done/total*100);
            return (
              <StatCard
                key={i} tone={i===0?'navy':'amber'}
                label={`PHASE ${p.n}`}
                value={`${pct}%`}
                sub={p.name}
                tag={`${done}/${total} done`}
                tagKind="amber"
              />
            );
          })}
          <StatCard tone="red" label="GATE STATUS" value="P1" sub="Locked until P1 complete" tag="5 blockers" tagKind="red"/>
        </div>

        <div style={{display:'flex', gap:8, margin:'16px 2px 10px'}}>
          {['all','Management','HR','COO','CIO','Compliance'].map(t => (
            <button key={t} className={`btn sm ${tag===t?'primary':''}`} onClick={()=>setTag(t)}>{t==='all'?'All roles':t}</button>
          ))}
          <div style={{marginLeft:'auto'}}>
            <button className="btn sm gold" onClick={() => newItemModal('Deliverable', [
              {key:'phase', label:'Phase', type:'select', options:['Phase 1','Phase 2','Phase 3','Phase 4','Phase 5']},
              {key:'title', label:'Deliverable title'},
              {key:'tag', label:'Owning function', type:'select', options:['Management','HR','COO','CIO','Compliance']},
              {key:'assignee', label:'Assigned to'},
              {key:'due', label:'Due date', type:'date'},
              {key:'desc', label:'Description', type:'textarea'},
            ])}><I.Plus style={{width:12,height:12}}/> New Deliverable</button>
          </div>
        </div>

        <div className="grid" style={{gap:12}}>
          {items.map((p, pIdx) => {
            const filtered = p.items.map((it, idx) => [it, idx]).filter(([it]) => tag==='all' || it[2]===tag);
            const done = p.items.filter(it => it[3]==='Done').length;
            const isOpen = open === p.n;
            return (
              <div className="card" key={p.n}>
                <div className="card-header" style={{cursor:'pointer'}} onClick={() => setOpen(isOpen?0:p.n)}>
                  <div style={{display:'flex', alignItems:'center', gap:12, flex:1}}>
                    <div style={{width:32, height:32, borderRadius:8, background:p.n===1?'var(--nav)':'#F1F5F9', color:p.n===1?'#fff':'var(--text)', display:'grid', placeItems:'center', fontWeight:700}}>{p.n}</div>
                    <div>
                      <h3>Phase {p.n} — {p.name}</h3>
                      <div className="sub">{done} of {p.items.length} deliverables complete</div>
                    </div>
                  </div>
                  <div className="actions">
                    <div style={{width:160}}><ProgressBar value={done/p.items.length*100} tone={p.n===1?'nav':'amber'}/></div>
                    <div className="mono-id" style={{fontWeight:600}}>{Math.round(done/p.items.length*100)}%</div>
                    {p.n>1 && <Badge kind="red">Gate locked</Badge>}
                    <I.Down style={{transform:isOpen?'rotate(180deg)':'rotate(0)', transition:'transform .2s'}}/>
                  </div>
                </div>
                {isOpen && (
                  <div>
                    <table className="tbl">
                      <thead><tr><th></th><th>ID</th><th>Deliverable</th><th>Tag</th><th>Assigned</th><th>Status</th><th>Verified</th></tr></thead>
                      <tbody>
                        {filtered.map(([it, idx], i) => {
                          const [id, t, tg, st, assignee, k] = it;
                          const chk = st === 'Done' ? 'done' : st === 'In Progress' ? 'progress' : '';
                          return (
                            <tr key={i} style={{cursor:'pointer'}}>
                              <td style={{width:32}}>
                                <div className={`dchk ${chk}`} onClick={(e) => { e.stopPropagation(); cycle(pIdx, idx); }} title="Click to cycle status">
                                  {st === 'Done' && <I.Check style={{width:10, height:10}}/>}
                                </div>
                              </td>
                              <td onClick={() => cycle(pIdx, idx)}><span className="mono-id">{id}</span></td>
                              <td onClick={() => cycle(pIdx, idx)}>{t}</td>
                              <td><RolePill kind={tg.toLowerCase()==='compliance'?'compliance':tg.toLowerCase()==='hr'?'hr':tg.toLowerCase()==='coo'?'coo':tg.toLowerCase()==='cio'?'cio':'management'}>{tg}</RolePill></td>
                              <td className="secondary">{assignee}</td>
                              <td onClick={() => cycle(pIdx, idx)}><Badge kind={k}>{st}</Badge></td>
                              <td className="secondary">{st==='Done' ? '✓ phase owner' : '—'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function Approvals() {
  const [tab, setTab] = React.useState('pending');
  return (
    <>
      <Topbar title="Approvals & Requests" subtitle="Multi-step approval chains · SLA timers · delegation log · immutable audit trail" />
      <div className="content">
        <div className="grid gx-5" style={{marginBottom:14}}>
          <StatCard tone="amber" label="PENDING" value="14" sub="3 with you" tag="2 overdue" tagKind="red"/>
          <StatCard tone="red" label="OVERDUE" value="2" sub="auto-escalated" tag="CEO+COO notified" tagKind="red"/>
          <StatCard tone="green" label="APPROVED THIS WK" value="9" sub="avg cycle 26h"/>
          <StatCard tone="blue" label="DELEGATED" value="1" sub="logged with reason"/>
          <StatCard tone="navy" label="REJECTED" value="2" sub="returned for changes"/>
        </div>

        <Card pad={false}>
          <div style={{padding:'12px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:14, alignItems:'center'}}>
            <div style={{display:'flex', gap:4}}>
              {[['pending','Pending',14],['mine','Assigned to me',3],['approved','Approved',9],['rejected','Rejected',2],['all','All',43]].map(([k, l, n]) => (
                <button key={k} className={`btn sm ${tab===k?'primary':''}`} onClick={()=>setTab(k)}>{l} <span className="mono" style={{opacity:0.6}}>· {n}</span></button>
              ))}
            </div>
            <div style={{marginLeft:'auto', display:'flex', gap:8}}>
              <button className="btn sm gold" onClick={() => newItemModal('Approval Request', [
                {key:'type', label:'Type', type:'select', options:['Document Approval','Hire Request','Policy Exception','Vendor','System Access','Financial']},
                {key:'title', label:'Title', placeholder:'e.g. L2-INFOSEC v1.0 approval'},
                {key:'priority', label:'Priority', type:'select', options:['High','Medium','Low']},
                {key:'chain', label:'Approval chain', type:'select', options:['BoardPolicy v2','OpPolicy v1','Hire v3','Vendor v1']},
                {key:'note', label:'Notes for approver', type:'textarea', placeholder:'Context, urgency, links…'},
              ])}><I.Plus style={{width:12,height:12}}/> New Request</button>
            </div>
          </div>
          <table className="tbl">
            <thead><tr><th>ID</th><th>Type</th><th>Title</th><th>Requester</th><th>Step</th><th>Current Approver</th><th>Priority</th><th>SLA</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {[
                ['APR-0142','Hire','MLRO appointment — A. Mahmoud','HR (S. Khan)','3/4','CEO','red','+18h overdue','red','Overdue'],
                ['APR-0149','Board Policy','L1 — Risk Appetite Statement v1.0','MLRO','3/4','CEO','red','5d 18h left','blue','Under Review'],
                ['APR-0151','Board Policy','L1 — Three Lines of Defence v3.0','MLRO','4/4','Board','red','4d 02h left','purple','Board Quorum'],
                ['APR-0153','Financial','Capital Adequacy Q2 reconciliation','CFO','2/3','CEO','amber','42h left','blue','Under Review'],
                ['APR-0154','Hire','Compliance Ops Analyst — M. Ali','HR','3/4','CEO','amber','67h left','blue','Under Review'],
                ['APR-0155','Vendor','UHY James engagement renewal','COO','2/3','CEO','amber','45h left','blue','Under Review'],
                ['APR-0156','Exception','Travel Rule threshold — institutional','MLRO','3/3','CEO','red','22h left','blue','Final'],
                ['APR-0148','Access','Production AWS access — DevOps','CISO (TBC)','2/3','CEO','amber','+6h overdue','amber','Escalated'],
                ['APR-0144','Doc Approval','L2-INFOSEC v1.0','CISO','—','—','red','—','red','Rejected → Changes'],
                ['APR-0143','Doc Approval','L4-WI-05 STR Filing v1.0','MLRO (TBC)','1/3','MLRO','red','+72h overdue','red','Stalled'],
              ].map(([id, type, title, req, step, appr, pri, sla, k, status], i) => (
                <tr key={i}>
                  <td><span className="mono-id" style={{color:'var(--text)', fontWeight:600}}>{id}</span></td>
                  <td className="secondary">{type}</td>
                  <td><b>{title}</b></td>
                  <td className="secondary">{req}</td>
                  <td className="mono-id">{step}</td>
                  <td className="secondary">{appr}</td>
                  <td><Badge kind={pri}>{pri==='red'?'High':'Med'}</Badge></td>
                  <td style={{color: sla.includes('overdue') ? 'var(--status-red)' : 'var(--text)', fontSize:11.5}}>{sla}</td>
                  <td><Badge kind={k}>{status}</Badge></td>
                  <td><button className="btn sm" onClick={() => { window.location.hash = '#/approval-detail'; }}>Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}

function ApprovalDetail() {
  return (
    <>
      <Topbar title="APR-0149 — Risk Appetite Statement v1.0" subtitle="Board Policy approval · Step 3 of 4 · CEO action required" />
      <div className="content">
        <div className="hero" style={{display:'flex', gap:24}}>
          <div style={{flex:1}}>
            <div className="crumbs">APPROVALS  /  BOARD POLICY  /  <span>APR-0149</span></div>
            <h2 style={{marginTop:6}}>Risk Appetite Statement v1.0</h2>
            <p className="muted" style={{maxWidth:680, marginTop:6}}>
              Establishes McCoin's tolerance bands for ML/TF, Operational, Cyber, and Prudential risk. Required by VARA CRM-1 before EWRA can be approved. Drafted by MLRO, requires CEO endorsement before Board quorum vote.
            </p>
            <div style={{display:'flex', gap:8, marginTop:14, flexWrap:'wrap'}}>
              <Badge kind="blue">Under Review</Badge>
              <Badge kind="red">High Priority</Badge>
              <Badge kind="amber">SLA: 5d 18h remaining</Badge>
              <Badge>Requester: MLRO (TBC)</Badge>
              <Badge>Document: L1-RAS</Badge>
            </div>
          </div>
          <div style={{display:'flex', gap:8, alignItems:'flex-start'}}>
            <button className="btn" onClick={() => approvalAction('escalate', 'APR-0149')}><I.AlertTri style={{width:12,height:12}}/> Escalate</button>
            <button className="btn" onClick={() => approvalAction('delegate', 'APR-0149')}><I.Users style={{width:12,height:12}}/> Delegate</button>
            <button className="btn" onClick={() => approvalAction('changes', 'APR-0149')}><I.Refresh style={{width:12,height:12}}/> Request changes</button>
            <button className="btn danger" onClick={() => approvalAction('reject', 'APR-0149')}>Reject</button>
            <button className="btn gold" onClick={() => approvalAction('approve', 'APR-0149')}><I.Check style={{width:12,height:12}}/> Approve</button>
          </div>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.4fr 1fr'}}>
          <div className="grid" style={{gap:14}}>
            <Card title="Approval Chain" sub="4-step · majority quorum on final step" pad={false}>
              <div style={{padding:'14px 18px', display:'flex', gap:0}}>
                {[
                  ['1. Drafter (Owner)', 'MLRO', 'Mar 28', 'green', 'Approve'],
                  ['2. MLRO review',     'MLRO', 'Apr 02', 'green', 'Approve'],
                  ['3. CEO review',      'K. Taghavi (you)', 'pending', 'blue', '—'],
                  ['4. Board quorum',    'Board (5)', 'queued', 'neutral', '—'],
                ].map(([step, who, when, k, action], i) => (
                  <div key={i} style={{flex:1, padding:'12px 12px 12px 0', borderRight: i<3?'1px solid var(--border)':'none', paddingLeft: i>0?12:0}}>
                    <div style={{display:'flex', alignItems:'center', gap:8}}>
                      <div style={{width:24, height:24, borderRadius:'50%', background: k==='green'?'var(--status-green)':k==='blue'?'var(--status-blue)':'#F1F5F9', color: k==='neutral'?'var(--text-3)':'#fff', display:'grid', placeItems:'center', fontSize:11, fontWeight:700}}>
                        {k==='green' ? <I.Check style={{width:12,height:12}}/> : (i+1)}
                      </div>
                      <div style={{fontWeight:600, fontSize:12}}>{step}</div>
                    </div>
                    <div style={{fontSize:11, color:'var(--text-2)', marginTop:6}}>{who}</div>
                    <div className="mono-id" style={{marginTop:4}}>{when}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Action History — immutable audit trail" pad={false}>
              <div style={{padding:14}}>
                <div className="timeline">
                  {[
                    ['blue','Today 09:14 · System',         'Step 3 opened — CEO review','SLA: 5d 18h remaining'],
                    ['green','Yesterday 17:21 · MLRO',      'Step 2 → Approve',          'Note: "Aligned with FATF Rec.16. No outstanding gaps."'],
                    ['blue','3d ago 11:00 · System',        'Step 1 → Step 2 transition','Auto-routed to MLRO'],
                    ['green','3d ago 10:58 · MLRO',         'Step 1 → Approve (draft sign-off)','—'],
                    ['blue','3d ago 09:30 · MLRO (creator)','Submitted for approval',    'IP: 10.20.4.12 · Session 7c2a'],
                  ].map(([k, m, t, d], i) => (
                    <div className={`tl-item ${k}`} key={i}>
                      <div className="tl-meta">{m}</div>
                      <div className="tl-title">{t}</div>
                      {d!=='—' && <div className="tl-desc">{d}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card title="Annotation & Discussion" sub="Comments inside the approval — visible to chain participants" pad={false}>
              <div style={{padding:14, display:'flex', flexDirection:'column', gap:10}}>
                {[
                  ['MLRO','Apr 02','Aligned the appetite metrics with VARA CRM-1.4. Sanctions section refreshed.'],
                  ['CCO','Apr 01','Sanity-checked Operational tolerance bands against historical KPI data.'],
                ].map(([who, when, txt], i) => (
                  <div key={i} style={{display:'flex', gap:10, padding:10, background:'#F8FAFC', borderRadius:8}}>
                    <div style={{width:28, height:28, borderRadius:'50%', background:'var(--gold)', color:'#1A1300', display:'grid', placeItems:'center', fontSize:11, fontWeight:600, flexShrink:0}}>{who[0]}</div>
                    <div>
                      <div style={{fontSize:12, fontWeight:500}}>{who} <span className="meta">· {when}</span></div>
                      <div style={{fontSize:12.5, color:'var(--text-2)', marginTop:2}}>{txt}</div>
                    </div>
                  </div>
                ))}
                <textarea placeholder="Add a comment…" style={{padding:10, borderRadius:8, border:'1px solid var(--border)', minHeight:60, fontFamily:'inherit', fontSize:12}}></textarea>
              </div>
            </Card>
          </div>

          <div className="grid" style={{gap:14, alignSelf:'start'}}>
            <Card title="Approval Metadata" pad={false}>
              <div style={{padding:14, display:'grid', gridTemplateColumns:'130px 1fr', rowGap:8, columnGap:14, fontSize:12.5}}>
                <span className="meta">Request ID</span><span className="mono-id">APR-0149</span>
                <span className="meta">Chain template</span><span>BoardPolicy v2</span>
                <span className="meta">Submitted</span><span>Apr 02 · 11:00 UTC</span>
                <span className="meta">Linked object</span><span>L1-RAS · v1.0 (Draft)</span>
                <span className="meta">VARA reference</span><span>CRM-1.4</span>
                <span className="meta">Classification</span><Badge kind="amber">Restricted</Badge>
                <span className="meta">SLA template</span><span>5 working days / step</span>
                <span className="meta">Escalation rule</span><span className="secondary">@SLA+24h → COO</span>
              </div>
            </Card>

            <Card title="SLA Countdown" pad={false}>
              <div style={{padding:18, textAlign:'center'}}>
                <div style={{display:'flex', justifyContent:'center', gap:12}}>
                  {[['5','DAYS'],['18','HOURS'],['42','MIN']].map(([n, l]) => (
                    <div key={l} style={{background:'#0F172A', color:'#fff', borderRadius:8, padding:'8px 14px', minWidth:60}}>
                      <div className="mono" style={{fontSize:22, fontWeight:700}}>{n}</div>
                      <div style={{fontSize:9, letterSpacing:1, opacity:0.7, marginTop:2}}>{l}</div>
                    </div>
                  ))}
                </div>
                <div className="meta" style={{marginTop:10}}>Auto-escalates to COO at +24h overdue</div>
              </div>
            </Card>

            <Card title="Linked Document Preview" pad={false}>
              <div style={{padding:14}}>
                <div style={{background:'#FAFAF7', border:'1px solid var(--border)', borderRadius:8, padding:'18px 16px', minHeight:120}}>
                  <div className="meta" style={{fontSize:9, letterSpacing:2, textAlign:'center'}}>BOARD POLICY · L1-RAS · v1.0 DRAFT</div>
                  <h4 style={{margin:'8px 0 4px', fontSize:14, textAlign:'center'}}>Risk Appetite Statement</h4>
                  <div className="meta" style={{textAlign:'center'}}>For Board endorsement — May 2026</div>
                  <div className="muted" style={{fontSize:11.5, marginTop:10, lineHeight:1.5}}>
                    "McCoin shall maintain zero appetite for ML/TF, sanctions, or proliferation-financing exposure…"
                  </div>
                </div>
                <button className="btn sm" style={{marginTop:10, width:'100%'}}>Open L1-RAS →</button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { RACI, Phases, Approvals, ApprovalDetail });
