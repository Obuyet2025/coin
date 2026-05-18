// Flow Inventory + Flow Detail

const FLOWS = [
  ['F01','Customer Acquisition & Marketing','T1','Critical','Head of CX','Live',100,'green','CX','VARA RR-04'],
  ['F02','KYC / AML Onboarding','T1','Critical','MLRO (TBC)','Blocked',10,'red','Compliance','VARA CRM-2.1'],
  ['F03','Suitability & Appropriateness Assessment','T1','Critical','CCO','Draft',45,'amber','Compliance','VARA MIR-3'],
  ['F04','Account Activation & Wallet Whitelisting','T1','Critical','MLRO (TBC)','Blocked',5,'red','Compliance','VARA CRM-3.4'],
  ['F05','Trade Order Execution (Buy / Sell)','T1','Critical','Legal & Compliance','In Review',55,'blue','OPS','VARA MIR-5'],
  ['F06','Deposit & Withdrawal Processing','T1','High','CFO','Draft',38,'amber','Finance','VARA RR-08'],
  ['F07','Travel Rule Verification','T1','Critical','MLRO (TBC)','Blocked',8,'red','Compliance','VARA CRM-7'],
  ['F08','Customer Support & Complaint Handling','T1','High','Head of CX','In Review',60,'blue','CX','VARA MR-6'],
  ['F09','Account Refresh & Offboarding','T1','High','MLRO (TBC)','Blocked',0,'red','Compliance','VARA CRM-2.4'],
  ['F10','Regulatory Reporting — STR via goAML','T1','Critical','MLRO (TBC)','Blocked',0,'red','Compliance','Federal 20/2018'],
  ['F11','Compliance Monitoring & Alert Management','T2','Critical','MLRO (TBC)','Blocked',0,'red','Compliance','VARA CRM-5'],
  ['F12','Risk Assessment — EWRA & BRA','T2','High','MLRO / CRO','Draft',22,'amber','Compliance','VARA CRM-1'],
  ['F13','Technology Incident & Cyber Response','T2','High','CISO (TBC)','Blocked',12,'red','IT','VARA MIR-12'],
  ['F14','Treasury & Capital Adequacy','T3','High','CFO','Approved',80,'green','Finance','VARA RR-06'],
  ['F15','HR — Staff Lifecycle (Hire/Train/Exit)','T3','Medium','HR Manager','Draft',40,'amber','HR','UAE Labor Law'],
];

function Flows() {
  const [tab, setTab] = React.useState('all');
  const [q, setQ] = React.useState('');
  let filtered = FLOWS.filter(f => {
    if (tab==='all') return true;
    if (tab==='blocked') return f[5]==='Blocked';
    if (tab==='draft') return f[5]==='Draft';
    if (tab==='review') return f[5]==='In Review';
    if (tab==='live') return f[5]==='Live' || f[5]==='Approved';
    return true;
  });
  if (q) {
    const ql = q.toLowerCase();
    filtered = filtered.filter(f => f[0].toLowerCase().includes(ql) || f[1].toLowerCase().includes(ql) || f[4].toLowerCase().includes(ql));
  }
  return (
    <>
      <Topbar title="Flow Inventory" subtitle="15 critical operational flows — atomic unit of the McCoin Operating Framework" />
      <div className="content">
        <div className="grid gx-5" style={{marginBottom:14}}>
          <StatCard tone="navy" label="TOTAL FLOWS" value="15" sub="3 tiers · 5 depts"/>
          <StatCard tone="green" label="LIVE / APPROVED" value="2" sub="F01, F14"/>
          <StatCard tone="blue" label="IN REVIEW" value="2" sub="F05, F08"/>
          <StatCard tone="amber" label="DRAFT" value="4" sub="F03, F06, F12, F15"/>
          <StatCard tone="red" label="BLOCKED" value="7" sub="MLRO + CISO seat" tag="Owner TBC" tagKind="red"/>
        </div>

        <Card pad={false}>
          <div style={{padding:'12px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:14, alignItems:'center'}}>
            <div style={{display:'flex', gap:4}}>
              {[
                ['all','All',15],['blocked','Blocked',7],['draft','Draft',4],['review','In Review',2],['live','Live',2]
              ].map(([k, l, n]) => (
                <button key={k} className={`btn sm ${tab===k?'primary':''}`} onClick={()=>setTab(k)}>{l} <span className="mono" style={{opacity:0.6}}>· {n}</span></button>
              ))}
            </div>
            <div style={{marginLeft:'auto', display:'flex', gap:8, alignItems:'center'}}>
              <div style={{display:'flex', alignItems:'center', gap:6, padding:'5px 10px', background:'#fff', border:'1px solid var(--border)', borderRadius:8}}>
                <I.Search style={{width:12,height:12, color:'var(--text-3)'}}/>
                <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Filter flows…" style={{border:'none', outline:'none', fontFamily:'inherit', fontSize:12, width:140}}/>
              </div>
              <button className="btn sm" onClick={() => window.toast('Filter pane (Tier · Department · Criticality · Owner)', 'info')}><I.Filter style={{width:12,height:12}}/> Filter</button>
              <button className="btn sm gold" onClick={() => newItemModal('Flow', [
                {key:'id', label:'Flow ID', placeholder:'F16'},
                {key:'name', label:'Name', placeholder:'e.g. Institutional Onboarding'},
                {key:'tier', label:'Tier', type:'select', options:['T1 — Pre-go-live','T2 — Within 30d','T3 — Within 90d']},
                {key:'crit', label:'Criticality', type:'select', options:['Critical','High','Medium','Low']},
                {key:'dept', label:'Department', type:'select', options:['Compliance','Operations','Finance','HR','IT','CX']},
                {key:'vara', label:'VARA reference', placeholder:'e.g. CRM-2.1'},
                {key:'desc', label:'Description', type:'textarea'},
              ])}><I.Plus style={{width:12,height:12}}/> New Flow</button>
            </div>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Tier</th><th>Criticality</th><th>Department</th><th>Accountable</th><th>VARA Ref</th><th>SOP Status</th><th>Progress</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan="10" style={{textAlign:'center', padding:24, color:'var(--text-3)'}}>No flows match your filter.</td></tr>
              )}
              {filtered.map(([id, name, tier, crit, owner, status, pct, tone, dept, vara], i) => (
                <tr key={i} style={{cursor:'pointer'}} onClick={() => go('flow-detail')}>
                  <td><span className="mono-id" style={{color:'var(--text)', fontWeight:600}}>{id}</span></td>
                  <td><b>{name}</b></td>
                  <td><Badge kind="tier">{tier}</Badge></td>
                  <td><Badge kind={crit==='Critical'?'red':crit==='High'?'amber':'blue'}>{crit}</Badge></td>
                  <td className="secondary">{dept}</td>
                  <td style={{color: owner.includes('TBC') ? 'var(--status-red)' : 'var(--text)', fontWeight: 500}}>{owner}</td>
                  <td className="mono-id">{vara}</td>
                  <td><Badge kind={tone}>{status}</Badge></td>
                  <td style={{minWidth:140}}>
                    <div style={{display:'flex', gap:8, alignItems:'center'}}>
                      <ProgressBar value={pct} tone={tone}/>
                      <span className="mono-id" style={{minWidth:30, textAlign:'right'}}>{pct}%</span>
                    </div>
                  </td>
                  <td><I.ChevR style={{color:'var(--text-3)'}}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}

function FlowDetail() {
  return (
    <>
      <Topbar title="F02 — KYC / AML Onboarding" subtitle="Tier 1 · Critical · Compliance · VARA CRM-2.1 · Federal 20/2018" />
      <div className="content">
        <div className="hero" style={{display:'flex', gap:24, alignItems:'flex-start'}}>
          <div style={{flex:1}}>
            <div className="crumbs">FLOW INVENTORY  /  TIER 1  /  <span>F02 — KYC / AML Onboarding</span></div>
            <h2 style={{marginTop:6}}>KYC / AML Onboarding</h2>
            <p className="muted" style={{maxWidth:680, marginTop:6}}>
              End-to-end identity verification for retail customers before any wallet activation. Drives Sumsub KYC, sanctions screening, PEP checks, and Travel Rule pre-checks. Accountable owner must be MLRO with VARA-approved appointment.
            </p>
            <div style={{display:'flex', gap:8, marginTop:14, flexWrap:'wrap'}}>
              <Badge kind="red">Status: Blocked</Badge>
              <Badge kind="red">Owner: TBC</Badge>
              <Badge kind="tier">Tier 1</Badge>
              <Badge kind="red">Criticality: Critical</Badge>
              <Badge kind="amber">SOP: Draft v0.3</Badge>
              <Badge>Last updated 2d ago</Badge>
            </div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <button className="btn" onClick={() => go('audit')}><I.Eye style={{width:12,height:12}}/> Audit Trail</button>
            <button className="btn primary" onClick={() => window.openModal({
              title: 'Update F02 status',
              sub: 'Status changes are logged in the immutable audit trail.',
              confirmText: 'Update',
              body: (
                <div>
                  <div className="field"><label>New status</label>
                    <select><option>Not Started</option><option selected>In Draft</option><option>Under Review</option><option>Approved</option><option>Live</option></select>
                  </div>
                  <div className="field"><label>Reason / comment</label>
                    <textarea placeholder="Why is the status changing?"></textarea>
                  </div>
                  <div className="field-hint">⚠ Status cannot advance past Draft while Accountable owner = TBC (SoD enforcement).</div>
                </div>
              ),
              onConfirm: () => window.toast('F02 status updated', 'success', 'Logged · gated on Accountable owner')
            })}><I.Plus style={{width:12,height:12}}/> Update Status</button>
          </div>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.4fr 1fr'}}>
          <div className="grid" style={{gap:14}}>
            <Card title="RACI" sub="Roles & responsibilities for this flow" pad={false}>
              <div style={{padding:14, display:'grid', gridTemplateColumns:'90px 1fr', gap:'10px 16px'}}>
                <div className="meta" style={{alignSelf:'center', color:'var(--status-red)', fontWeight:700, letterSpacing:1}}>A — ACCOUNTABLE</div>
                <div style={{display:'flex', alignItems:'center', gap:8}}>
                  <div style={{width:24, height:24, borderRadius:'50%', background:'#FECACA', color:'var(--status-red)', display:'grid', placeItems:'center', fontWeight:600, fontSize:11}}>?</div>
                  <span style={{color:'var(--status-red)', fontWeight:600}}>— TBC (MLRO seat vacant) —</span>
                  <Badge kind="red">Blocker</Badge>
                </div>
                <div className="meta" style={{alignSelf:'center', color:'var(--status-blue)', fontWeight:700, letterSpacing:1}}>R — RESPONSIBLE</div>
                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                  {['Priya J.','Mariam A.','Hassan O.'].map(n => (
                    <span className="role-pill" key={n}>{n}</span>
                  ))}
                </div>
                <div className="meta" style={{alignSelf:'center', color:'var(--status-amber)', fontWeight:700, letterSpacing:1}}>C — CONSULTED</div>
                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                  {['CEO','CCO','Legal','CISO (TBC)'].map(n => <span className="role-pill" key={n}>{n}</span>)}
                </div>
                <div className="meta" style={{alignSelf:'center', color:'var(--text-2)', fontWeight:700, letterSpacing:1}}>I — INFORMED</div>
                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                  {['COO','Internal Audit','Board'].map(n => <span className="role-pill" key={n}>{n}</span>)}
                </div>
              </div>
            </Card>

            <Card title="Linked SOP & Work Instructions" pad={false}>
              {[
                ['L3-F02', 'SOP — KYC/AML Onboarding v0.3', 'Draft', 'amber'],
                ['L4-WI-01', 'WI — Sumsub KYC v2.1', 'Approved', 'green'],
                ['L4-WI-02', 'WI — Sumsub Travel Rule v1.4', 'Approved', 'green'],
                ['L4-WI-04', 'WI — Chainalysis KYT Alert Handling v1.0', 'Approved', 'green'],
                ['L4-WI-08', 'WI — EDD Case File Completion v1.2', 'In Review', 'blue'],
              ].map(([id, name, status, k], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id">{id}</span>
                  <div style={{flex:1, fontSize:12.5}}>{name}</div>
                  <Badge kind={k}>{status}</Badge>
                  <I.ChevR style={{color:'var(--text-3)'}}/>
                </div>
              ))}
            </Card>

            <Card title="Linked Controls & Risks" pad={false}>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', borderBottom:'1px solid var(--border)'}}>
                <div style={{padding:14, borderRight:'1px solid var(--border)'}}>
                  <div className="meta" style={{marginBottom:8, fontWeight:600, letterSpacing:1}}>CONTROLS · 6</div>
                  {[
                    ['C-K01','Document authenticity check (Sumsub)','Preventive','Auto'],
                    ['C-K02','Sanctions list screening','Preventive','Auto'],
                    ['C-K03','PEP check','Detective','Auto'],
                    ['C-K04','EDD trigger thresholds','Detective','Auto'],
                  ].map(([id, n, t, m], i) => (
                    <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0', fontSize:12}}>
                      <span className="mono-id">{id}</span>
                      <span style={{flex:1}}>{n}</span>
                      <span className="meta">{t} · {m}</span>
                    </div>
                  ))}
                </div>
                <div style={{padding:14}}>
                  <div className="meta" style={{marginBottom:8, fontWeight:600, letterSpacing:1}}>RISKS · 4</div>
                  {[
                    ['R-AML-01','Undetected ML through onboarding','red'],
                    ['R-AML-02','Sanctions-list mis-match','amber'],
                    ['R-OP-08','KYC turnaround SLA breach','amber'],
                    ['R-REG-03','Travel Rule non-compliance','red'],
                  ].map(([id, n, k], i) => (
                    <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0', fontSize:12}}>
                      <span className="mono-id">{id}</span>
                      <span style={{flex:1}}>{n}</span>
                      <Badge kind={k}>{k==='red'?'High':'Medium'}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="grid" style={{gap:14, alignSelf:'start'}}>
            <Card title="Dependencies" sub="This flow blocks / is blocked by" pad={false}>
              <div style={{padding:14}}>
                <div className="meta" style={{marginBottom:6, fontWeight:600, letterSpacing:1}}>PREREQUISITES</div>
                <div style={{display:'flex', flexDirection:'column', gap:6}}>
                  <div style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0', borderTop:'1px solid var(--border)'}}>
                    <span className="mono-id">F01</span><span style={{flex:1}}>Customer Acquisition & Marketing</span><Badge kind="green">Live</Badge>
                  </div>
                </div>
                <div className="meta" style={{marginTop:14, marginBottom:6, fontWeight:600, letterSpacing:1}}>BLOCKS</div>
                <div style={{display:'flex', flexDirection:'column'}}>
                  {[
                    ['F04','Account Activation & Whitelisting'],
                    ['F05','Trade Order Execution'],
                    ['F07','Travel Rule Verification'],
                    ['F09','Account Refresh & Offboarding'],
                    ['F11','Compliance Monitoring'],
                  ].map(([id, n], i) => (
                    <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 0', borderTop:'1px solid var(--border)'}}>
                      <span className="mono-id">{id}</span><span style={{flex:1}}>{n}</span><Badge kind="red">Blocked by F02</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card title="Status & Lifecycle" pad={false}>
              <div style={{padding:14, display:'flex', alignItems:'center', gap:6, fontSize:11}}>
                {['Not Started','In Draft','Under Review','Approved','Live'].map((s, i) => (
                  <React.Fragment key={s}>
                    <Badge kind={i===1?'amber':'neutral'} dot={false}>{s}</Badge>
                    {i<4 && <I.ChevR style={{width:10,height:10, color:'var(--text-3)'}}/>}
                  </React.Fragment>
                ))}
              </div>
            </Card>

            <Card title="Audit Trail — last 5 events" pad={false}>
              <div style={{padding:14}}>
                <div className="timeline">
                  {[
                    ['amber','2d ago · S. Khan (HR)', 'Updated owner to "TBC"', 'Reason: MLRO offer not yet signed'],
                    ['blue', '4d ago · M. Hassan (CCO)', 'Linked F02 to L2-AML Policy', '—'],
                    ['blue', '5d ago · System', 'Auto-generated control test schedule', 'C-K01..K04 quarterly'],
                    ['red',  '8d ago · System', 'Status → Blocked', 'Trigger: Accountable = null'],
                    ['green','10d ago · K. Taghavi (CEO)', 'Created F02', 'Initial draft'],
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
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Flows, FlowDetail, FLOWS });
