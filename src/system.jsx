// Audit Trail, Personal Workspace, User Management

function Audit() {
  return (
    <>
      <Topbar title="Audit Trail" subtitle="Immutable action log · INSERT-only at the database level · 8-year retention" />
      <div className="content">
        <div className="grid gx-5" style={{marginBottom:14}}>
          <StatCard tone="navy" label="EVENTS TODAY" value="1,427" sub="all actions, all users"/>
          <StatCard tone="blue" label="EVENTS THIS WK" value="9,841"/>
          <StatCard tone="green" label="EXPORTS YTD" value="32" sub="all watermarked"/>
          <StatCard tone="amber" label="LOGIN ANOMALIES" value="3" sub="auto-MFA challenge" tag="Reviewed" tagKind="green"/>
          <StatCard tone="purple" label="RETENTION" value="8 yr" sub="VARA min · current oldest 14mo"/>
        </div>

        <Card pad={false}>
          <div style={{padding:'12px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
            <div className="topbar-search" style={{width:320}}>
              <I.Search style={{width:14, height:14}}/>
              <span>Search audit logs — user, object, action…</span>
            </div>
            <button className="btn sm"><I.Down style={{width:12,height:12}}/> Action: All</button>
            <button className="btn sm"><I.Down style={{width:12,height:12}}/> User: All</button>
            <button className="btn sm"><I.Down style={{width:12,height:12}}/> Object: All</button>
            <button className="btn sm"><I.Clock style={{width:12,height:12}}/> Last 24h</button>
            <div style={{marginLeft:'auto', display:'flex', gap:8}}>
              <button className="btn sm" onClick={() => window.openModal({
                title: 'Generate Audit Pack',
                sub: 'One-click compile of all evidence, approvals, and audit trail for a scope and date range',
                confirmText: 'Generate ZIP',
                body: (
                  <div>
                    <div className="field"><label>Scope</label>
                      <select><option>Phase 1 completion pack</option><option>VARA annual review evidence</option><option>UHY James internal audit Q2</option><option>Custom range</option></select>
                    </div>
                    <div className="field-row">
                      <div className="field"><label>From</label><input type="date" defaultValue="2026-01-01"/></div>
                      <div className="field"><label>To</label><input type="date" defaultValue="2026-05-18"/></div>
                    </div>
                    <div className="field-hint">⚠ Output is watermarked: McCoin Virtual Assets · CONFIDENTIAL · Exported by [you].</div>
                  </div>
                ),
                onConfirm: () => window.toast('Audit pack generation queued — ~2 min', 'success', 'You will receive a download link by email')
              })}><I.Pkg style={{width:12,height:12}}/> Export Audit Pack</button>
            </div>
          </div>
          <table className="tbl">
            <thead><tr><th>Timestamp (UTC)</th><th>User</th><th>Role</th><th>Action</th><th>Object</th><th>Object ID</th><th>IP</th><th>Note</th></tr></thead>
            <tbody>
              {[
                ['2026-05-18 14:42:17','K. Taghavi','ceo','APPROVE','document','L1-3LD','10.4.21.18','Step 4 final approval · v3.0'],
                ['2026-05-18 14:39:02','System','—','CREATE','task','TSK-9821','—','Auto-gen ack tasks for L1-3LD v3.0'],
                ['2026-05-18 14:21:11','M. Hassan','cco','REQUEST_CHANGES','document','L2-AML','10.4.21.42','Note: FATF Rec.16 alignment'],
                ['2026-05-18 13:55:48','S. Khan','hr_manager','UPLOAD','evidence','EV-2204','10.4.21.55','Linked P1-03 + F15'],
                ['2026-05-18 12:14:33','Y. Riahi','coo','UPDATE','flow','F08','10.4.21.27','status: Draft → In Review'],
                ['2026-05-18 11:08:51','System','—','ESCALATE','approval','APR-0142','—','SLA breach +24h → CEO'],
                ['2026-05-18 10:22:09','O. Demir','cfo','UPDATE','kpi','KPI-FIN-04','10.4.21.61','Capital adequacy → 148%'],
                ['2026-05-18 09:14:00','System','—','OPEN_STEP','approval','APR-0149','—','Step 3 opened — CEO'],
                ['2026-05-18 08:42:18','K. Taghavi','ceo','LOGIN','—','—','10.4.21.18','MFA: TOTP · device known'],
                ['2026-05-18 08:21:35','System','—','RUN','job','DocReviewCycle','—','Found 4 docs due in <30d'],
                ['2026-05-17 22:14:12','UHY James','internal_auditor','EXPORT','audit_pack','PCK-118','203.0.113.4','Q2 evidence pack · 247 files'],
                ['2026-05-17 18:48:27','MLRO Apr-svc','—','CREATE','cascade','CSC-2026-02','—','VARA CRM Rev 4.2 detected'],
              ].map(([ts, user, role, act, obj, oid, ip, note], i) => (
                <tr key={i}>
                  <td className="mono-id" style={{whiteSpace:'nowrap'}}>{ts}</td>
                  <td><b>{user}</b></td>
                  <td><RolePill kind={role==='ceo'?'ceo':role==='coo'?'coo':role==='hr_manager'?'hr':role==='cco'?'compliance':role==='cfo'?'compliance':'management'}>{role}</RolePill></td>
                  <td><Badge kind={act.includes('APPROVE')?'green':act.includes('REJECT')||act.includes('ESCALATE')?'red':act.includes('REQUEST')?'amber':act.includes('LOGIN')?'blue':'neutral'}>{act}</Badge></td>
                  <td className="secondary">{obj}</td>
                  <td className="mono-id">{oid}</td>
                  <td className="mono-id">{ip}</td>
                  <td className="secondary" style={{maxWidth:280}}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{padding:'10px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px solid var(--border)', color:'var(--text-2)', fontSize:11.5}}>
            <span>Showing 12 of <b>1,427</b> events today · cursor-based pagination</span>
            <div style={{display:'flex', gap:6}}>
              <button className="btn sm" disabled>← Prev</button>
              <button className="btn sm">Next →</button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

function Workspace() {
  const [done, setDone] = React.useState({});
  const tasks = [
    ['Confirm MLRO offer terms with A. Mahmoud','Today','red'],
    ['Sign UHY engagement letter','Tomorrow','amber'],
    ['Brief Board on Phase 1 status (1-pager)','Fri May 22','blue'],
    ['Endorse Risk Appetite Statement (CEO review)','Mon May 25','blue'],
    ['Approve CISO offer (final selection)','Thu May 28','blue'],
    ['Review Q2 VARA filing pack','Wed Jun 03','blue'],
    ['Sign quarterly capital attestation','Fri Jun 05','blue'],
  ];
  const toggleTask = (i, label) => {
    setDone(d => {
      const next = { ...d, [i]: !d[i] };
      window.toast(next[i] ? `Completed: ${label}` : `Reopened: ${label}`, next[i] ? 'success' : 'info');
      return next;
    });
  };
  return (
    <>
      <Topbar title="My Workspace" subtitle="Personal queue · tasks · acknowledgments · activity — Kasra Taghavi · CEO" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="red" label="MY OVERDUE" value="2" sub="approvals"/>
          <StatCard tone="amber" label="MY APPROVALS" value="7" sub="SLA ≤ 72h"/>
          <StatCard tone="blue" label="MY TASKS" value="11" sub="3 due this week"/>
          <StatCard tone="purple" label="ACKS PENDING" value="2" sub="L1 policies"/>
          <StatCard tone="green" label="DONE TODAY" value="4" sub="actions completed"/>
          <StatCard tone="navy" label="MY ESCALATIONS" value="1" sub="active"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.4fr 1fr'}}>
          <div className="grid" style={{gap:14}}>
            <Card title="My Approvals" sub="Sorted by SLA breach risk" pad={false}>
              {[
                ['APR-0142','Hire — MLRO appointment','overdue 18h','red'],
                ['APR-0149','L1 Risk Appetite Statement','5d 18h left','blue'],
                ['APR-0151','L1 Three Lines of Defence v3','4d 02h left','blue'],
                ['APR-0153','Capital Adequacy Q2 filing','42h left','amber'],
                ['APR-0155','UHY engagement renewal','45h left','amber'],
                ['APR-0156','Travel Rule threshold exception','22h left','red'],
                ['APR-0148','AWS prod access — DevOps','overdue 6h','red'],
              ].map(([id, t, sla, k], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id">{id}</span>
                  <div style={{flex:1, fontSize:12.5}}>{t}</div>
                  <span className="meta" style={{color: sla.includes('overdue') ? 'var(--status-red)' : 'var(--text-2)'}}>{sla}</span>
                  <button className="btn sm primary" onClick={() => go('approval-detail')}>Review</button>
                </div>
              ))}
            </Card>

            <Card title="My Tasks" sub="Assigned to me — 11 open" pad={false}>
              {tasks.map(([t, dt, k], i) => (
                <div className="hover-row" key={i} onClick={() => toggleTask(i, t)} style={{cursor:'pointer'}}>
                  <div className={`dchk ${done[i] ? 'done' : ''}`} style={{flexShrink:0}}>
                    {done[i] && <I.Check style={{width:10, height:10}}/>}
                  </div>
                  <div style={{flex:1, fontSize:12.5, textDecoration: done[i] ? 'line-through' : 'none', color: done[i] ? 'var(--text-3)' : 'var(--text)'}}>{t}</div>
                  <span className="meta" style={{color: dt==='Today'||dt==='Tomorrow' ? 'var(--status-red)' : 'var(--text-2)'}}>{dt}</span>
                </div>
              ))}
            </Card>
          </div>

          <div className="grid" style={{gap:14, alignSelf:'start'}}>
            <Card title="Documents requiring my acknowledgment" pad={false}>
              {[
                ['L1-3LD','Three Lines of Defence v3.0','today','red'],
                ['L1-WB','Whistleblowing Policy v1.1','+3 days','amber'],
              ].map(([id, t, dt, k], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id">{id}</span>
                  <div style={{flex:1, fontSize:12.5}}>{t}</div>
                  <span className="meta" style={{color: k==='red'?'var(--status-red)':'var(--text-2)'}}>by {dt}</span>
                  <button className="btn sm gold" onClick={() => acknowledgeDoc(id)}>Acknowledge</button>
                </div>
              ))}
            </Card>

            <Card title="My Escalations" sub="Items I have escalated" pad={false}>
              {[
                ['APR-0144','L2-INFOSEC v1.0 (rejected)','CISO seat vacant','red'],
              ].map(([id, t, why, k], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id">{id}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12.5}}>{t}</div>
                    <div className="meta">{why}</div>
                  </div>
                  <Badge kind={k}>Stalled</Badge>
                </div>
              ))}
            </Card>

            <Card title="My recent activity" pad={false}>
              <div style={{padding:14}}>
                <div className="timeline">
                  {[
                    ['green','14:42','Approved L1-3LD v3.0','—'],
                    ['blue','08:42','Logged in via MFA','Device known · 10.4.21.18'],
                    ['amber','Yesterday 17:30','Delegated APR-0140 to COO','Reason: travel'],
                    ['green','Yesterday 11:09','Approved APR-0138','—'],
                  ].map(([k, t, ttl, d], i) => (
                    <div className={`tl-item ${k}`} key={i}>
                      <div className="tl-meta">{t}</div>
                      <div className="tl-title">{ttl}</div>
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

function UsersPage() {
  return (
    <>
      <Topbar title="User Management" subtitle="Roles · MFA · sessions · access reviews · super_admin only" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="USERS" value="14" sub="of 24 target headcount"/>
          <StatCard tone="green" label="MFA ENABLED" value="14/14" sub="100%"/>
          <StatCard tone="blue" label="ACTIVE TODAY" value="11" sub="last 24h login"/>
          <StatCard tone="amber" label="ROLE CHANGES" value="3" sub="last 30 days"/>
          <StatCard tone="red" label="VACANT" value="2" sub="MLRO + CISO" tag="VARA-controlled" tagKind="red"/>
          <StatCard tone="purple" label="ANOMALIES" value="0" sub="login flagged this week"/>
        </div>

        <Card pad={false} title="Users" actions={<>
          <button className="btn sm" onClick={() => window.toast('Filter by role (13 available)', 'info')}><I.Filter style={{width:12,height:12}}/> Role</button>
          <button className="btn sm" onClick={() => window.toast('Filter by department (Compliance · OPS · Finance · HR · IT · CX)', 'info')}><I.Filter style={{width:12,height:12}}/> Department</button>
          <button className="btn sm gold" onClick={() => newItemModal('User', [
            {key:'name', label:'Full name'},
            {key:'email', label:'Email', type:'email', placeholder:'firstname.lastname@mccoin.ae'},
            {key:'role', label:'Role', type:'select', options:['ceo','coo','mlro','cco','ciso','cfo','hr_manager','product_manager','compliance_ops','analyst','internal_auditor','vendor']},
            {key:'dept', label:'Department', type:'select', options:['Management','Operations','Compliance','Finance','HR','IT / Security','Product','CX']},
            {key:'mfa', label:'Require MFA on first login?', type:'select', options:['Yes (mandatory)','No']},
          ])}><I.Plus style={{width:12,height:12}}/> Invite User</button>
        </>}>
          <table className="tbl">
            <thead><tr><th></th><th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>MFA</th><th>Last login</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {[
                ['KT','Kasra Taghavi','kasra.t@mccoin.ae','ceo','Management','TOTP','12 min ago','green','Active'],
                ['YR','Yasmin Riahi','yasmin.r@mccoin.ae','coo','Operations','TOTP','2h ago','green','Active'],
                ['MH','Maryam Hassan','maryam.h@mccoin.ae','cco','Compliance','TOTP','1h ago','green','Active'],
                ['OD','Omar Demir','omar.d@mccoin.ae','cfo','Finance','TOTP','5h ago','green','Active'],
                ['SK','Sara Khan','sara.k@mccoin.ae','hr_manager','HR','TOTP','Today','green','Active'],
                ['AM','Aamir Mahmoud','aamir.m@mccoin.ae','mlro','Compliance','Pending','—','amber','Provisioning'],
                ['—','— vacant —','—','ciso','IT / Security','—','—','red','Seat vacant'],
                ['PJ','Priya Joshi','priya.j@mccoin.ae','compliance_ops','Compliance','TOTP','30 min ago','green','Active'],
                ['HO','Hassan Othman','hassan.o@mccoin.ae','compliance_ops','Compliance','TOTP','Today','green','Active'],
                ['ND','Nora Dakhil','nora.d@mccoin.ae','product_manager','Product','TOTP','3h ago','green','Active'],
                ['UJ','UHY James (audit)','audit@uhyjames.ae','internal_auditor','External','TOTP','2d ago','blue','Read-only'],
                ['IB','Inspector — VARA','inspector@vara.ae','internal_auditor','External','TOTP','Never','neutral','Time-limited'],
              ].map(([init, name, em, role, dept, mfa, lastLogin, k, status], i) => (
                <tr key={i}>
                  <td>
                    <div style={{width:28, height:28, borderRadius:'50%', background:init==='—'?'#F1F5F9':'var(--gold)', color:'#1A1300', display:'grid', placeItems:'center', fontWeight:600, fontSize:10}}>{init}</div>
                  </td>
                  <td><b style={{color: name.includes('vacant') ? 'var(--status-red)' : 'var(--text)'}}>{name}</b></td>
                  <td className="mono-id" style={{fontSize:11}}>{em}</td>
                  <td><RolePill kind={role==='ceo'?'ceo':role==='coo'?'coo':role==='cco'||role==='mlro'?'compliance':role==='cfo'?'compliance':role==='hr_manager'?'hr':role==='ciso'?'cio':role==='product_manager'?'product':'management'}>{role}</RolePill></td>
                  <td className="secondary">{dept}</td>
                  <td><Badge kind={mfa==='TOTP'?'green':mfa==='Pending'?'amber':'red'} dot={false}>{mfa}</Badge></td>
                  <td className="secondary">{lastLogin}</td>
                  <td><Badge kind={k}>{status}</Badge></td>
                  <td><button className="btn sm ghost">⋯</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="grid gx-3" style={{marginTop:14}}>
          <Card title="Role-permission matrix" sub="13 roles · combined RBAC + ABAC" pad={false}>
            {[
              ['super_admin','full access','red'],
              ['board','read-only + Board approvals','purple'],
              ['ceo','full read · approve all','blue'],
              ['coo','operational modules · approve','green'],
              ['mlro','AML sole-approver · STR','amber'],
              ['cco','compliance · L2 approver','amber'],
              ['ciso','InfoSec · RBAC mutations','blue'],
              ['cfo','finance · capital reports','green'],
              ['hr_manager','HR · hiring · training','purple'],
              ['compliance_ops','SOP execution only','amber'],
              ['internal_auditor','read-only all + export','neutral'],
              ['analyst','non-classified dept read','neutral'],
              ['vendor','restricted shared docs','neutral'],
            ].map(([r, d, k], i) => (
              <div className="hover-row" key={i}>
                <span className="mono-id" style={{minWidth:130}}>{r}</span>
                <div style={{flex:1, fontSize:12, color:'var(--text-2)'}}>{d}</div>
                <Badge kind={k}>—</Badge>
              </div>
            ))}
          </Card>

          <Card title="Access Reviews" sub="Quarterly cycle · privileged accounts" pad={false}>
            {[
              ['AWS Production', 'Mar 15', 'Apr 15', 'green'],
              ['Sumsub Admin', 'Feb 02', 'Overdue', 'red'],
              ['Chainalysis KYT', 'Mar 22', 'Apr 22', 'green'],
              ['goAML Portal', '—', 'Vacant', 'red'],
              ['Zand Bank Portal', 'Mar 30', 'Apr 30', 'green'],
              ['Hex Trust Custody', 'Feb 18', 'Overdue', 'red'],
              ['Production DB write', 'Apr 02', 'May 02', 'amber'],
            ].map(([s, last, due, k], i) => (
              <div className="hover-row" key={i}>
                <div style={{flex:1}}>
                  <div style={{fontSize:12.5, fontWeight:500}}>{s}</div>
                  <div className="meta">last: {last}</div>
                </div>
                <Badge kind={k}>{due}</Badge>
              </div>
            ))}
          </Card>

          <Card title="Security posture" pad={false}>
            <div style={{padding:18}}>
              {[
                ['Mandatory MFA',     '100%', 'green'],
                ['SSO (SAML/OIDC)',    'pending integration', 'amber'],
                ['Session timeout',    '30 min idle (Board: 15)', 'green'],
                ['IP allow-list',       '6 roles enforced', 'green'],
                ['Device fingerprint',  'enabled', 'green'],
                ['Anomaly detection',   'enabled · 0 triggers', 'green'],
                ['TLS / at-rest enc.',  'TLS 1.3 / AES-256', 'green'],
              ].map(([k, v, c], i) => (
                <div className="hover-row" key={i} style={{padding:'8px 0'}}>
                  <div style={{flex:1, fontSize:12.5}}>{k}</div>
                  <Badge kind={c}>{v}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Audit, Workspace, UsersPage });
