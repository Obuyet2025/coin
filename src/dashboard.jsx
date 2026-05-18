// Main Dashboard — matches existing screenshot

function Dashboard() {
  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle="McCoin Operational Framework — Management Intelligence Platform"
      />
      <div className="content">
        {/* Alert banner */}
        <div className="alert">
          <I.AlertTri className="ic" style={{width:14,height:14}}/>
          <span><b>Phase 1 Active</b> — 15 flow owners TBC</span>
          <span className="sep">·</span>
          <span>8 Level 1 Board Policies need drafting</span>
          <span className="sep">·</span>
          <span>3 approvals pending</span>
          <span className="sep">·</span>
          <span>MLRO seat must be confirmed before go-live</span>
        </div>

        {/* Stat cards */}
        <div className="grid g-stat" style={{marginTop:14}}>
          <StatCard tone="navy" label="TOTAL FLOWS" value="15" sub="3 tiers · 5 depts" tag={<><span className="role-pill" style={{fontSize:9, padding:'1px 5px'}}>T1:10</span>&nbsp;<span className="role-pill" style={{fontSize:9, padding:'1px 5px'}}>T2:3</span>&nbsp;<span className="role-pill" style={{fontSize:9, padding:'1px 5px'}}>T3:2</span></>} tagKind="neutral"/>
          <StatCard tone="red"  label="SOPS APPROVED" value="0" sub="of 15 required" tag="15 remaining" tagKind="red"/>
          <StatCard tone="amber" label="OWNERS TBC" value="15" sub="Need named person" tag="Action required" tagKind="amber"/>
          <StatCard tone="blue" label="DOCS READY" value="1" sub="of 47 required" tag="46 to build" tagKind="blue"/>
          <StatCard tone="green" label="PHASE 1 PROGRESS" value="0%" sub="0/8 tasks" tag="8 remain" tagKind="green"/>
          <StatCard tone="red" label="PENDING APPROVALS" value="3" sub="Awaiting action" link="View all"/>
        </div>

        {/* Two-column section: phases + priority actions */}
        <div className="grid gx-2" style={{marginTop:16, gridTemplateColumns:'1.3fr 1fr'}}>
          <Card
            title="Implementation Phases"
            sub="5-phase MOF rollout progress"
            actions={<button className="btn sm" onClick={() => go('phases')}>View All →</button>}
            pad={false}
          >
            {[
              ['Phase 1 — Foundation', 0, 'nav'],
              ['Phase 2 — Operational Architecture Mapping', 0, 'nav'],
              ['Phase 3 — Policies & Procedures', 0, 'nav'],
              ['Phase 4 — Controls, KPI & Risk Monitoring', 0, 'nav'],
              ['Phase 5 — Continuous Improvement', 0, 'nav'],
            ].map(([t, pct, tone], i) => (
              <div className="phase-row" key={i}>
                <div className="num-bubble">{i+1}</div>
                <div style={{flex:1}}>
                  <div className="title">{t}</div>
                  <div style={{display:'flex', alignItems:'center', gap:10, marginTop:6}}>
                    <ProgressBar value={pct} tone={tone}/>
                  </div>
                </div>
                <div className="pct">{pct}%</div>
              </div>
            ))}
          </Card>

          <Card
            title="Priority Actions"
            sub="Immediate attention required"
            pad={false}
          >
            {[
              ['red',   'Name MLRO immediately',           'Blocks F02,F07,F09,F10,F11,F12. No client onboarding possible.', 'users'],
              ['red',   'Name Implementation Owner',       'One accountable person for all Phase 1 workstreams.', 'phases'],
              ['red',   'Draft Risk Appetite Statement',   'Bounds all other policies. Required before EWRA can be finalised.', 'document-detail'],
              ['amber', 'Set calendar dates — all 15 flows', 'Flow register has no confirmed dates. Phase 2 cannot plan without them.', 'flows'],
              ['amber', 'Confirm CISO appointment',        'InfoSec Policy, BCP, and RBAC all blocked without CISO in seat.', 'users'],
            ].map(([k, t, d, route], i) => (
              <div className={`prio ${k}`} key={i} style={{cursor:'pointer'}} onClick={() => go(route)}>
                <div className="dot"></div>
                <div style={{flex:1}}>
                  <div className="title">{t}</div>
                  <div className="desc">{d}</div>
                </div>
                <I.ChevR style={{color:'var(--text-3)'}}/>
              </div>
            ))}
          </Card>
        </div>

        {/* Two-column: flow status + document build */}
        <div className="grid gx-2" style={{marginTop:14}}>
          <Card
            title="Flow Status by Tier"
            sub="SOP build progress"
            actions={<button className="btn sm" onClick={() => go('flows')}>Manage →</button>}
            pad={false}
          >
            <div className="tier-row">
              <div className="tag">T1</div>
              <div className="label">Tier 1 — Before Go-Live</div>
              <div style={{flex:2}}><ProgressBar value={0} tone="red"/></div>
              <div className="pct">0/10</div>
            </div>
            <div className="tier-row">
              <div className="tag t2">T2</div>
              <div className="label">Tier 2 — Within 30 Days</div>
              <div style={{flex:2}}><ProgressBar value={0} tone="amber"/></div>
              <div className="pct">0/3</div>
            </div>
            <div className="tier-row">
              <div className="tag t3">T3</div>
              <div className="label">Tier 3 — Within 90 Days</div>
              <div style={{flex:2}}><ProgressBar value={0} tone="blue"/></div>
              <div className="pct">0/2</div>
            </div>
          </Card>

          <Card
            title="Document Build Progress"
            sub="Policy hierarchy production"
            actions={<button className="btn sm" onClick={() => go('documents')}>View →</button>}
            pad={false}
          >
            {[
              ['Level 1 — Board Policies',     1, 9,  'nav'],
              ['Level 2 — Op Policies',        0, 15, 'amber'],
              ['Level 3 — SOPs',               0, 15, 'amber'],
              ['Level 4 — Work Instructions',  0, 8,  'amber'],
            ].map(([l, done, total, tone], i) => (
              <div className="lvl-row" key={i}>
                <div className="label">{l}</div>
                <div style={{flex:2}}><ProgressBar value={(done/total)*100} tone={tone}/></div>
                <div className="pct" style={{color: done===0 ? 'var(--status-amber)' : 'var(--status-blue)'}}>{done}/{total}</div>
              </div>
            ))}
          </Card>
        </div>

        {/* Bottom row: recent activity + upcoming */}
        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="Recent Platform Activity" sub="Last 24 hours · all roles" pad={false}>
            <div style={{padding:'14px 18px'}}>
              <div className="timeline">
                {[
                  ['green', '09:42 · K. Taghavi (CEO)', 'Approved L1 Board Policy — Three Lines of Defence v2.0', 'Now active. Routed to all in-scope users for acknowledgment.'],
                  ['blue',  '08:15 · System', 'Auto-generated 12 Phase 2 deliverable tasks', 'Triggered by Phase 1 Foundation gate clearing item P1-04.'],
                  ['amber', '07:58 · M. Hassan (CCO)', 'Requested changes on L2-AML-CFT Policy', 'Note: "Sanctions section needs FATF Rec.16 alignment."'],
                  ['red',   'Yesterday · System', 'SLA breached on Approval #APR-0142 (Hire — MLRO)', 'Auto-escalated to CEO. 48h timer started.'],
                  ['blue',  'Yesterday · S. Khan (HR)', 'Uploaded evidence: VARA RR-01 hiring matrix v3', 'Linked to Phase 1 deliverable P1-03 and F15.'],
                ].map(([k, meta, t, d], i) => (
                  <div className={`tl-item ${k}`} key={i}>
                    <div className="tl-meta">{meta}</div>
                    <div className="tl-title">{t}</div>
                    <div className="tl-desc">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="VARA Readiness Score" sub="Composite gate score across all modules" pad={false}>
            <div style={{padding:'18px 18px 12px'}}>
              <div style={{display:'flex', alignItems:'baseline', gap:10}}>
                <div style={{fontSize:42, fontWeight:700, color:'var(--status-amber)', lineHeight:1}}>17<span style={{fontSize:18, color:'var(--text-3)'}}>/100</span></div>
                <Badge kind="amber">Not Ready</Badge>
              </div>
              <div className="meta" style={{marginTop:6}}>Target: ≥ 85 before VARA inspection window (Q3 2026)</div>
            </div>
            <div style={{padding:'4px 18px 18px'}}>
              {[
                ['Governance Hierarchy',   60, 'amber'],
                ['Document Library',        2, 'red'],
                ['RACI Coverage',          15, 'red'],
                ['Control Effectiveness',   0, 'red'],
                ['Cascade Readiness',      30, 'amber'],
                ['Audit Trail Coverage',  100, 'green'],
              ].map(([l, v, t], i) => (
                <div key={i} style={{display:'flex', alignItems:'center', gap:10, padding:'7px 0'}}>
                  <div style={{flex:1, fontSize:12.5}}>{l}</div>
                  <div style={{flex:1}}><ProgressBar value={v} tone={t}/></div>
                  <div className="pct" style={{minWidth:30, fontSize:11.5, color:'var(--text-2)'}}>{v}%</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

window.Dashboard = Dashboard;
