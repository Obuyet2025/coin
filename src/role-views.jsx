// Role-specific dashboards: CEO, COO, HR, CIO/CISO, Product

function RoleHeader({ role, title, subtitle }) {
  const map = {
    ceo:'CEO', coo:'COO', hr:'HR', cio:'CIO/CISO', product:'PRODUCT'
  };
  return (
    <Topbar title={title} subtitle={subtitle} />
  );
}

function CEOView() {
  return (
    <>
      <Topbar title="CEO View" subtitle="Executive operational intelligence — what needs your decision today" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="VARA READINESS" value="17%" sub="Composite gate score" tag="Below threshold" tagKind="red"/>
          <StatCard tone="red"  label="MY APPROVALS" value="7" sub="awaiting CEO action" tag="2 overdue" tagKind="red"/>
          <StatCard tone="amber" label="CRITICAL BLOCKERS" value="5" sub="Phase 1 blocked items" tag="See action list" tagKind="amber"/>
          <StatCard tone="blue" label="BOARD ITEMS" value="3" sub="Quorum required" tag="2 due this week" tagKind="blue"/>
          <StatCard tone="green" label="CAPITAL ADEQUACY" value="148%" sub="VARA minimum: 100%" tag="Healthy" tagKind="green"/>
          <StatCard tone="purple" label="PHASE GATE" value="P1" sub="of 5" tag="62 days to go-live" tagKind="purple"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.5fr 1fr'}}>
          <Card title="Approvals awaiting CEO" sub="Sorted by SLA breach risk" pad={false}>
            {[
              ['APR-0142', 'Hire — MLRO (VARA-controlled)', 'amber', 'Submitted 3d 14h ago · SLA: 72h · OVERDUE', 'red'],
              ['APR-0149', 'L1 Board Policy — Risk Appetite Statement', 'red',   'Submitted 1d 02h ago · SLA: 5d · On track', 'blue'],
              ['APR-0151', 'L1 Board Policy — Three Lines of Defence v3', 'red', 'Submitted 22h ago · SLA: 5d · On track', 'blue'],
              ['APR-0153', 'Capital Adequacy Q2 Filing — Zand reconciliation', 'amber', 'Submitted 8h ago · SLA: 48h · On track', 'blue'],
              ['APR-0154', 'Hire — Compliance Operations Analyst (2 of 2)', 'amber', 'Submitted 5h ago · SLA: 72h · On track', 'blue'],
              ['APR-0155', 'Vendor — UHY James Engagement Letter renewal', 'amber', 'Submitted 2h ago · SLA: 48h · On track', 'blue'],
              ['APR-0156', 'Policy Exception — Travel Rule threshold for institutional onboarding', 'red', 'Submitted 1h ago · SLA: 24h · MLRO approved', 'green'],
            ].map(([id, t, pri, sla, slaK], i) => (
              <div className="hover-row" key={i}>
                <span className="mono-id">{id}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13, fontWeight:500}}>{t}</div>
                  <div style={{fontSize:11, color:'var(--text-2)', marginTop:2}}>{sla}</div>
                </div>
                <Badge kind={pri}>{pri==='red'?'High':'Medium'}</Badge>
                <button className="btn sm primary" onClick={() => go('approval-detail')}>Review</button>
              </div>
            ))}
          </Card>

          <div className="grid" style={{gridTemplateRows:'auto 1fr', gap:14}}>
            <Card title="Board Calendar — Next 90 days" pad={false}>
              {[
                ['JUN 02', 'Q2 Board Meeting', 'VARA quarterly pack due'],
                ['JUN 14', 'Audit Committee', 'UHY findings review'],
                ['JUL 03', 'Q2 VARA Filing', 'Capital + AML stats'],
                ['JUL 28', 'Annual EWRA', 'MLRO presentation'],
              ].map(([d, t, s], i) => (
                <div className="hover-row" key={i}>
                  <div style={{textAlign:'center', minWidth:42}}>
                    <div className="mono" style={{fontSize:9, color:'var(--text-3)', letterSpacing:1}}>{d.split(' ')[0]}</div>
                    <div className="mono" style={{fontSize:14, fontWeight:700}}>{d.split(' ')[1]}</div>
                  </div>
                  <div>
                    <div style={{fontSize:12.5, fontWeight:500}}>{t}</div>
                    <div style={{fontSize:11, color:'var(--text-2)'}}>{s}</div>
                  </div>
                </div>
              ))}
            </Card>

            <Card title="Strategic Risks" sub="Above appetite — your decisions" pad={false}>
              {[
                ['R-001', 'MLRO seat vacant past target date', 'Critical'],
                ['R-007', 'Three Lines of Defence policy lapsed', 'High'],
                ['R-012', 'Zand Bank capital reconciliation manual', 'Medium'],
              ].map(([id, t, sev], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id">{id}</span>
                  <div style={{flex:1, fontSize:12.5}}>{t}</div>
                  <Badge kind={sev==='Critical'?'red':sev==='High'?'amber':'blue'}>{sev}</Badge>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

function COOView() {
  const flows = [
    ['F01','Customer Acquisition & Marketing','T1','Head of CX','Draft', 30, 'amber'],
    ['F02','KYC / AML Onboarding','T1','MLRO (TBC)','Blocked', 10, 'red'],
    ['F03','Suitability & Appropriateness','T1','CCO','Draft', 45, 'amber'],
    ['F04','Account Activation & Whitelisting','T1','MLRO (TBC)','Blocked', 5, 'red'],
    ['F05','Trade Order Execution','T1','Legal & Compliance','Review', 55, 'blue'],
    ['F06','Deposit & Withdrawal','T1','CFO','Draft', 38, 'amber'],
    ['F07','Travel Rule Verification','T1','MLRO (TBC)','Blocked', 8, 'red'],
    ['F08','Customer Support & Complaints','T1','Head of CX','Review', 60, 'blue'],
    ['F09','Account Refresh & Offboarding','T1','MLRO (TBC)','Blocked', 0, 'red'],
    ['F10','Regulatory Reporting — STR','T1','MLRO (TBC)','Blocked', 0, 'red'],
    ['F11','Compliance Monitoring & Alerts','T2','MLRO (TBC)','Blocked', 0, 'red'],
    ['F12','Risk Assessment — EWRA & BRA','T2','MLRO / CRO','Draft', 22, 'amber'],
    ['F13','Tech Incident & Cyber Response','T2','CISO (TBC)','Blocked', 12, 'red'],
    ['F14','Treasury & Capital Adequacy','T3','CFO','Approved', 80, 'green'],
    ['F15','HR — Staff Lifecycle','T3','HR Manager','Draft', 40, 'amber'],
  ];
  return (
    <>
      <Topbar title="COO View" subtitle="Operational health — 15 critical flows · SLA · vendors · Phase 2 deliverables" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="FLOWS LIVE" value="1" sub="of 15"/>
          <StatCard tone="red"  label="FLOWS BLOCKED" value="7" sub="Owner TBC or dep" tag="MLRO + CISO seat" tagKind="red"/>
          <StatCard tone="amber" label="SLA AT RISK" value="3" sub="next 7 days"/>
          <StatCard tone="blue" label="VENDORS LIVE" value="4/6" sub="Hex Trust, Zand, Sumsub, Chainalysis"/>
          <StatCard tone="green" label="PHASE 2 ITEMS" value="12" sub="0 started" tag="Gate locked" tagKind="amber"/>
          <StatCard tone="purple" label="PROCESS IMPRV." value="7" sub="lessons logged"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.6fr 1fr'}}>
          <Card title="15-Flow Operational Health" sub="Live readiness vs target — sorted by criticality" pad={false}>
            <div style={{padding:'4px 14px 14px'}}>
              {flows.map(([id, name, tier, owner, status, pct, tone], i) => (
                <div key={i} style={{display:'grid', gridTemplateColumns:'52px 1.4fr 32px 1fr 90px 1fr 50px', gap:10, alignItems:'center', padding:'8px 4px', borderBottom: i<flows.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <span className="mono-id" style={{fontWeight:600, color:'var(--text)'}}>{id}</span>
                  <div style={{fontSize:12.5}}>{name}</div>
                  <Badge kind="tier">{tier}</Badge>
                  <div style={{fontSize:11.5, color: owner.includes('TBC') ? 'var(--status-red)' : 'var(--text-2)'}}>{owner}</div>
                  <Badge kind={tone}>{status}</Badge>
                  <ProgressBar value={pct} tone={tone}/>
                  <div className="pct" style={{fontSize:11}}>{pct}%</div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid" style={{gap:14}}>
            <Card title="Vendor Status" pad={false}>
              {[
                ['Hex Trust MENA', 'Custodian', 'Integration live', 'green'],
                ['Zand Bank', 'Banking', 'Manual reconciliation', 'amber'],
                ['Sumsub', 'KYC / Travel Rule', 'API live · prod', 'green'],
                ['Chainalysis', 'KYT / Screening', 'API live · prod', 'green'],
                ['goAML (UAE FIU)', 'STR Filing', 'Portal access only', 'amber'],
                ['UHY James', 'Internal Audit', 'Engagement renewal due', 'red'],
              ].map(([v, r, s, k], i) => (
                <div className="hover-row" key={i}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12.5, fontWeight:500}}>{v}</div>
                    <div style={{fontSize:11, color:'var(--text-2)'}}>{r}</div>
                  </div>
                  <Badge kind={k}>{s}</Badge>
                </div>
              ))}
            </Card>

            <Card title="SLA Readiness — next 7 days" pad={false}>
              {[
                ['KYC turnaround ≤ 24h', '92%', 'green'],
                ['STR draft → MLRO ≤ 48h', '67%', 'amber'],
                ['Complaint resolution ≤ 5d', '88%', 'green'],
                ['Withdrawal processing ≤ 24h', '54%', 'red'],
              ].map(([l, v, k], i) => (
                <div className="hover-row" key={i}>
                  <div style={{flex:1, fontSize:12.5}}>{l}</div>
                  <Badge kind={k}>{v}</Badge>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

function HRView() {
  return (
    <>
      <Topbar title="HR View" subtitle="Hiring · onboarding · training · succession — VARA-controlled roles tracked daily" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="red" label="VARA-CRITICAL VACANT" value="2" sub="MLRO, CISO" tag="Blocking 7 flows" tagKind="red"/>
          <StatCard tone="amber" label="TIME TO FILL" value="48d" sub="MLRO · open since Mar 18"/>
          <StatCard tone="blue" label="OFFERS OUT" value="4" sub="2 VARA-controlled"/>
          <StatCard tone="navy" label="HEADCOUNT" value="14/24" sub="58% of target plan"/>
          <StatCard tone="green" label="TRAINING DONE" value="78%" sub="company-wide" tag="AML mod overdue" tagKind="amber"/>
          <StatCard tone="purple" label="SUCCESSION" value="3/9" sub="critical roles covered"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.4fr 1fr'}}>
          <Card title="Hiring Pipeline" sub="VARA-controlled roles first" pad={false}>
            <table className="tbl">
              <thead><tr><th>Role</th><th>Stage</th><th>Candidate</th><th>Days open</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  ['MLRO (Money Laundering Reporting Officer)', 'Board approval', 'A. Mahmoud', '48', 'red', 'Awaiting CEO approval'],
                  ['CISO', 'Final interview', '2 candidates', '32', 'amber', 'Interviews this week'],
                  ['Compliance Operations Analyst', 'Offer signed', 'P. Joshi', '21', 'green', 'Start date Jun 15'],
                  ['Compliance Operations Analyst', 'Reference check', 'M. Ali', '14', 'blue', 'In progress'],
                  ['Customer Support Lead', 'Shortlist', '6 candidates', '10', 'blue', 'Screening week'],
                  ['Trade Operations Analyst', 'Sourcing', '—', '7', 'amber', 'Recruiter brief sent'],
                ].map(([role, stage, cand, days, k, status], i) => (
                  <tr key={i}>
                    <td><div style={{fontWeight:500}}>{role}</div></td>
                    <td className="secondary">{stage}</td>
                    <td className="secondary">{cand}</td>
                    <td className="mono-id">{days}d</td>
                    <td><Badge kind={k}>{status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card title="Training Completion by Department" pad={false}>
            {[
              ['Compliance', 95, 'green'],
              ['Operations', 88, 'green'],
              ['Finance', 80, 'green'],
              ['Customer Experience', 72, 'amber'],
              ['Engineering / IT', 65, 'amber'],
              ['Management', 92, 'green'],
            ].map(([d, p, t], i) => (
              <div style={{padding:'12px 16px', borderBottom: '1px solid var(--border)'}} key={i}>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:12.5, marginBottom:6}}>
                  <span>{d}</span><span className="mono">{p}%</span>
                </div>
                <ProgressBar value={p} tone={t}/>
              </div>
            ))}
          </Card>
        </div>

        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="Succession Plan — critical roles" pad={false}>
            {[
              ['CEO', 'Kasra Taghavi', 'COO (interim)', 'green'],
              ['MLRO', '— vacant —', '— none —', 'red'],
              ['CISO', '— vacant —', '— none —', 'red'],
              ['COO', 'Y. Riahi', 'Head of OPS', 'green'],
              ['CFO', 'O. Demir', '— gap —', 'amber'],
              ['CCO', 'M. Hassan', 'Compliance Ops Lead', 'amber'],
            ].map(([role, holder, succ, k], i) => (
              <div className="hover-row" key={i}>
                <div style={{flex:1, fontSize:12.5}}><b>{role}</b></div>
                <div style={{flex:1, fontSize:12, color: holder.includes('vacant') ? 'var(--status-red)' : 'var(--text)'}}>{holder}</div>
                <div style={{flex:1, fontSize:12, color: succ.includes('none') || succ.includes('gap') ? 'var(--status-red)' : 'var(--text-2)'}}>{succ}</div>
                <Badge kind={k}>{k==='green'?'Covered':k==='amber'?'Gap':'Vacant'}</Badge>
              </div>
            ))}
          </Card>

          <Card title="HR Phase Deliverables — Phase 2 + 3" pad={false}>
            {[
              ['P2-HR-01', 'Define role-card for all 24 positions', 'In progress', 'amber'],
              ['P2-HR-02', 'Sign-off RACI for HR-owned flows', 'Pending', 'amber'],
              ['P2-HR-03', 'Onboarding workflow — VARA-controlled', 'Done', 'green'],
              ['P3-HR-01', 'Codify training catalogue (12 modules)', 'In progress', 'amber'],
              ['P3-HR-02', 'AML training — annual refresher rollout', 'Pending', 'amber'],
              ['P3-HR-03', 'Whistleblowing channel operationalised', 'Done', 'green'],
            ].map(([id, t, s, k], i) => (
              <div className="hover-row" key={i}>
                <span className="mono-id">{id}</span>
                <div style={{flex:1, fontSize:12.5}}>{t}</div>
                <Badge kind={k}>{s}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

function CIOView() {
  return (
    <>
      <Topbar title="CIO / CISO View" subtitle="Security posture · system access · cyber incidents · BCP/DR" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="red"   label="OPEN CYBER INCIDENTS" value="0" sub="P1/P2 last 30d" tag="No active threats" tagKind="green"/>
          <StatCard tone="amber" label="ACCESS REVIEWS DUE" value="6" sub="Privileged accounts" tag="Quarterly review" tagKind="amber"/>
          <StatCard tone="navy"  label="MFA COVERAGE" value="100%" sub="all authenticated users"/>
          <StatCard tone="blue"  label="BCP/DR" value="Tested" sub="Apr 12, 2026" tag="Next test Jul" tagKind="blue"/>
          <StatCard tone="green" label="VULNS PATCHED" value="42/47" sub="last 30 days" tag="5 in progress" tagKind="amber"/>
          <StatCard tone="purple" label="INFOSEC POLICY" value="Draft" sub="L2-INFOSEC" tag="CISO seat vacant" tagKind="red"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="System Access Matrix — Privileged" pad={false}>
            <table className="tbl">
              <thead><tr><th>System</th><th>Users</th><th>Last review</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  ['AWS Production', 4, 'Mar 15, 2026', 'green', 'Compliant'],
                  ['Sumsub Admin', 3, 'Feb 02, 2026', 'amber', 'Review overdue'],
                  ['Chainalysis KYT', 5, 'Mar 22, 2026', 'green', 'Compliant'],
                  ['goAML Portal', 1, '—', 'red', 'MLRO seat vacant'],
                  ['Zand Bank Portal', 2, 'Mar 30, 2026', 'green', 'Compliant'],
                  ['Hex Trust Custody Dashboard', 3, 'Feb 18, 2026', 'amber', 'Review overdue'],
                ].map(([s, u, r, k, st], i) => (
                  <tr key={i}>
                    <td><b>{s}</b></td>
                    <td className="mono-id">{u}</td>
                    <td className="secondary">{r}</td>
                    <td><Badge kind={k}>{st}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card title="Infrastructure Posture" sub="AWS me-south-1 · production" pad={false}>
            {[
              ['RDS PostgreSQL · Multi-AZ', 'Healthy', 'green'],
              ['ElastiCache Redis · cluster', 'Healthy', 'green'],
              ['S3 evidence bucket · versioned', 'Healthy', 'green'],
              ['CloudFront · static assets', 'Healthy', 'green'],
              ['Backup → eu-west-1 (Dublin)', 'Last: 6h ago', 'green'],
              ['SES email service', 'Healthy', 'green'],
              ['BullMQ queue · DLQ', '2 jobs', 'amber'],
            ].map(([s, st, k], i) => (
              <div className="hover-row" key={i}>
                <div style={{flex:1, fontSize:12.5}}>{s}</div>
                <Badge kind={k}>{st}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

function ProductView() {
  return (
    <>
      <Topbar title="Product View" subtitle="Build status · vendor integrations · technical go-live checklist" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="INTEGRATIONS LIVE" value="4/6" sub="prod-ready"/>
          <StatCard tone="amber" label="FLOWS — BUILD" value="2" sub="F04, F05 in progress"/>
          <StatCard tone="red" label="GO-LIVE BLOCKERS" value="3" sub="tech only"/>
          <StatCard tone="green" label="API UPTIME" value="99.94%" sub="last 30 days"/>
          <StatCard tone="blue" label="SDK VERSIONS" value="v1.0" sub="Sumsub, Chainalysis"/>
          <StatCard tone="purple" label="UAT WINDOW" value="Jun 16–28" sub="2 weeks pre-launch"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="Integration Status" pad={false}>
            <table className="tbl">
              <thead><tr><th>Vendor</th><th>Function</th><th>Env</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  ['Sumsub','KYC + Travel Rule','prod','green','Live'],
                  ['Chainalysis','KYT + Wallet Screening','prod','green','Live'],
                  ['Hex Trust MENA','Custody settlement','prod','green','Live'],
                  ['Zand Bank','Capital reconciliation','sandbox','amber','Manual fallback'],
                  ['goAML (UAE FIU)','STR filing','prod','red','Portal-only (no API)'],
                  ['AWS SES','Transactional email','prod','green','Live'],
                ].map(([v, f, e, k, st], i) => (
                  <tr key={i}>
                    <td><b>{v}</b></td>
                    <td className="secondary">{f}</td>
                    <td className="mono-id">{e}</td>
                    <td><Badge kind={k}>{st}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card title="Go-Live Technical Checklist" pad={false}>
            {[
              ['Sumsub KYC webhook handler','done','green'],
              ['Chainalysis KYT alert ingestion','done','green'],
              ['Travel Rule message router','done','green'],
              ['Hex Trust settlement reconciliation','done','green'],
              ['Zand Bank API integration','blocked','red'],
              ['STR submission audit log','in-progress','amber'],
              ['Penetration test (3rd party)','scheduled','blue'],
              ['Load test 500 concurrent users','scheduled','blue'],
            ].map(([t, s, k], i) => (
              <div className="hover-row" key={i}>
                <div style={{width:18, height:18, borderRadius:4, background: k==='green' ? 'var(--status-green)' : k==='red' ? 'var(--status-red)' : '#fff', border:`1px solid var(--border)`, display:'grid', placeItems:'center'}}>
                  {k==='green' && <I.Check style={{color:'#fff', width:12, height:12}}/>}
                </div>
                <div style={{flex:1, fontSize:12.5}}>{t}</div>
                <Badge kind={k}>{s}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { CEOView, COOView, HRView, CIOView, ProductView });
