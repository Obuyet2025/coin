// Risk Register, Control Register, Regulatory Cascade, Incident Manager

function Risks() {
  return (
    <>
      <Topbar title="Risk Register" subtitle="VARA CRM-aligned · 3 Lines of Defence · EWRA + BRA scheduled" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="TOTAL RISKS" value="42" sub="8 categories"/>
          <StatCard tone="red" label="HIGH (RED)" value="6" sub="≥ 15 score" tag="Immediate attention" tagKind="red"/>
          <StatCard tone="amber" label="MEDIUM (AMBER)" value="14" sub="8-14 score"/>
          <StatCard tone="green" label="LOW (GREEN)" value="22" sub="≤ 7 score"/>
          <StatCard tone="blue" label="OPEN EXCEPTIONS" value="3" sub="awaiting close"/>
          <StatCard tone="purple" label="NEXT EWRA" value="Jul 28" sub="annual review"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1fr 1.4fr'}}>
          <Card title="Risk Heatmap" sub="Inherent · 5×5 grid · click cell for risks" pad={false}>
            <div style={{padding:18}}>
              <div className="heat">
                <div className="lbl" style={{writingMode:'vertical-rl', transform:'rotate(180deg)', height:'auto', justifySelf:'end'}}>IMPACT</div>
                {[5,4,3,2,1].map(impact => (
                  <React.Fragment key={impact}>
                    {impact===5 && <div className="lbl">5</div>}
                    {impact===4 && <div className="lbl">4</div>}
                    {impact===3 && <div className="lbl">3</div>}
                    {impact===2 && <div className="lbl">2</div>}
                    {impact===1 && <div className="lbl">1</div>}
                    {[1,2,3,4,5].map(lk => {
                      const score = impact*lk;
                      const c = score>=15?'h-red':score>=10?'h-orange':score>=5?'h-yellow':'h-green';
                      const ct = score===20?2:score===15?1:score===12?1:score===9?2:score===6?3:score===4?1:score===8?2:score===10?1:0;
                      return <div key={lk} className={`cell ${c}`}>{ct>0?ct:''}</div>;
                    })}
                  </React.Fragment>
                ))}
                <div></div>
                <div className="lbl">1</div><div className="lbl">2</div><div className="lbl">3</div><div className="lbl">4</div><div className="lbl">5</div>
              </div>
              <div className="meta" style={{textAlign:'center', marginTop:6}}>LIKELIHOOD →</div>
            </div>
          </Card>

          <Card title="Risk Register — top 8 by score" pad={false} actions={<button className="btn sm gold" onClick={() => newItemModal('Risk', [
            {key:'cat', label:'Category', type:'select', options:['ML/TF','PF','Sanctions','Operational','Cyber','Reputational','Prudential']},
            {key:'desc', label:'Risk description', type:'textarea'},
            {key:'impact', label:'Impact (1–5)', type:'select', options:['1','2','3','4','5']},
            {key:'likely', label:'Likelihood (1–5)', type:'select', options:['1','2','3','4','5']},
            {key:'owner', label:'Risk owner', type:'select', options:['MLRO','COO','CISO','CFO','CEO']},
            {key:'mit', label:'Mitigation strategy', type:'textarea'},
          ])}><I.Plus style={{width:12,height:12}}/> New Risk</button>}>
            <table className="tbl">
              <thead><tr><th>ID</th><th>Risk</th><th>Cat</th><th>Inh.</th><th>Res.</th><th>Owner</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  ['R-AML-01','Undetected ML through onboarding','ML/TF',20,12,'MLRO (TBC)','red','Open'],
                  ['R-REG-03','Travel Rule non-compliance','Reg',16,8,'MLRO (TBC)','red','Open'],
                  ['R-PRU-01','Capital adequacy breach','Prud',15,6,'CFO','green','Mitigated'],
                  ['R-CYB-04','Production data breach','Cyber',15,9,'CISO (TBC)','amber','Open'],
                  ['R-OP-02','KYC SLA breach > 24h','Op',12,8,'COO','amber','Open'],
                  ['R-AML-02','Sanctions-list mis-match','Sanctions',12,4,'MLRO','green','Mitigated'],
                  ['R-OP-08','Vendor concentration · Sumsub','Op',10,5,'COO','amber','Accepted'],
                  ['R-REP-01','Reputation hit from STR leak','Rep',10,3,'CEO','green','Mitigated'],
                ].map(([id, n, cat, inh, res, own, k, st], i) => (
                  <tr key={i}>
                    <td><span className="mono-id">{id}</span></td>
                    <td><b>{n}</b></td>
                    <td className="secondary">{cat}</td>
                    <td><span className="mono-id" style={{color: inh>=15?'var(--status-red)':inh>=8?'var(--status-amber)':'var(--status-green)', fontWeight:700}}>{inh}</span></td>
                    <td><span className="mono-id" style={{fontWeight:700}}>{res}</span></td>
                    <td className="secondary">{own}</td>
                    <td><Badge kind={k}>{st}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <Card title="Open Exceptions" sub="Control failures requiring remediation · validator required to close" pad={false} actions={<span className="meta">Risk owners cannot self-close</span>}>
          <table className="tbl">
            <thead><tr><th>ID</th><th>Control</th><th>Severity</th><th>Root cause</th><th>Owner</th><th>Validator</th><th>Target close</th><th>Status</th></tr></thead>
            <tbody>
              {[
                ['EX-014','C-K01 — Document authenticity','High','Sumsub doc-mismatch on Q2 sample','Compliance Ops','UHY James','Jun 14','red','In Remediation'],
                ['EX-015','C-TR02 — Travel Rule message','Medium','Outbound message delay >5 min','OPS','MLRO','Jun 22','amber','Open'],
                ['EX-016','C-FIN03 — Reconciliation','Medium','Zand portal CSV column shift','Finance','Internal Audit','Jun 30','blue','In Remediation'],
              ].map(([id, c, sev, rc, own, val, dt, k, st], i) => (
                <tr key={i}>
                  <td><span className="mono-id">{id}</span></td>
                  <td><b>{c}</b></td>
                  <td><Badge kind={sev==='High'?'red':'amber'}>{sev}</Badge></td>
                  <td className="secondary">{rc}</td>
                  <td className="secondary">{own}</td>
                  <td className="secondary">{val}</td>
                  <td className="mono-id">{dt}</td>
                  <td><Badge kind={k}>{st}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}

function Controls() {
  return (
    <>
      <Topbar title="Control Register" subtitle="Preventive · Detective · Corrective controls · scheduled testing · effectiveness scoring" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="navy" label="TOTAL CONTROLS" value="58" sub="across 15 flows"/>
          <StatCard tone="green" label="EFFECTIVE" value="34" sub="80-100 score"/>
          <StatCard tone="amber" label="PARTIAL" value="16" sub="50-79 score"/>
          <StatCard tone="red" label="INEFFECTIVE" value="3" sub="< 50 score" tag="3 exceptions" tagKind="red"/>
          <StatCard tone="blue" label="AUTOMATED" value="71%" sub="41 of 58"/>
          <StatCard tone="purple" label="TESTS THIS WEEK" value="9" sub="2 overdue" tag="See schedule" tagKind="amber"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.6fr 1fr'}}>
          <Card title="Control Register" sub="Sorted by effectiveness (ascending)" pad={false} actions={<><button className="btn sm" onClick={() => window.toast('Filter: type, mode, owner, effectiveness band', 'info')}><I.Filter style={{width:12,height:12}}/> Filter</button><button className="btn sm gold" onClick={() => newItemModal('Control', [
            {key:'name', label:'Control name'},
            {key:'type', label:'Type', type:'select', options:['Preventive','Detective','Corrective']},
            {key:'mode', label:'Mode', type:'select', options:['Automated','Manual']},
            {key:'flow', label:'Linked flow(s)', placeholder:'e.g. F02, F11'},
            {key:'risk', label:'Linked risk(s)', placeholder:'e.g. R-AML-01'},
            {key:'freq', label:'Testing frequency', type:'select', options:['Daily','Weekly','Monthly','Quarterly','Annual']},
            {key:'owner', label:'Owner', type:'select', options:['MLRO','CCO','COO','CISO','CFO','OPS','Compliance Ops']},
          ])}><I.Plus style={{width:12,height:12}}/> New Control</button></>}>
            <table className="tbl">
              <thead><tr><th>ID</th><th>Name</th><th>Type</th><th>Mode</th><th>Flow</th><th>Last tested</th><th>Effectiveness</th></tr></thead>
              <tbody>
                {[
                  ['C-TR02','Travel Rule message delivery','Det','Auto','F07','Apr 02',45,'red'],
                  ['C-FIN03','Bank reconciliation diff','Det','Manual','F06,F14','Mar 28',58,'amber'],
                  ['C-K01','Doc authenticity check','Prev','Auto','F02','Apr 14',72,'amber'],
                  ['C-K02','Sanctions list screening','Prev','Auto','F02,F09','Apr 20',88,'green'],
                  ['C-K03','PEP check','Det','Auto','F02','Apr 20',86,'green'],
                  ['C-AML07','Transaction monitoring rules','Det','Auto','F11','Apr 18',82,'green'],
                  ['C-CYB02','Privileged access logging','Det','Auto','F13','Apr 22',95,'green'],
                  ['C-FIN01','Capital adequacy alert','Prev','Auto','F14','Apr 26',99,'green'],
                ].map(([id, n, t, m, f, lt, eff, k], i) => (
                  <tr key={i}>
                    <td><span className="mono-id">{id}</span></td>
                    <td><b>{n}</b></td>
                    <td><Badge kind={t==='Prev'?'green':t==='Det'?'blue':'amber'}>{t}</Badge></td>
                    <td className="secondary">{m}</td>
                    <td className="mono-id">{f}</td>
                    <td className="secondary">{lt}</td>
                    <td>
                      <div style={{display:'flex', alignItems:'center', gap:8}}>
                        <div style={{flex:1, minWidth:60}}><ProgressBar value={eff} tone={k}/></div>
                        <span className="mono-id" style={{fontWeight:700, color:k==='red'?'var(--status-red)':k==='amber'?'var(--status-amber)':'var(--status-green)'}}>{eff}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card title="Testing Schedule — next 14 days" pad={false}>
            {[
              ['Today','C-CYB02 · Privileged access log','CISO','Quarterly','blue'],
              ['+2 d','C-AML07 · Transaction monitoring','MLRO','Monthly','amber'],
              ['+3 d','C-K01 · Document authenticity','Compliance Ops','Monthly','amber'],
              ['+5 d','C-TR02 · Travel Rule msg delivery','OPS','Weekly','red'],
              ['+7 d','C-FIN03 · Bank reconciliation','Finance','Monthly','amber'],
              ['+10 d','C-FIN01 · Capital adequacy','CFO','Daily','green'],
              ['+12 d','C-K02 · Sanctions list screening','MLRO','Monthly','amber'],
            ].map(([dt, n, who, fr, k], i) => (
              <div className="hover-row" key={i}>
                <div className="mono-id" style={{minWidth:42, color: dt==='Today'?'var(--status-red)':'var(--text-2)'}}>{dt}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12.5, fontWeight:500}}>{n}</div>
                  <div className="meta">{fr} · {who}</div>
                </div>
                <Badge kind={k}>{k==='red'?'Failing':k==='amber'?'Watch':k==='blue'?'Due':'OK'}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

function Cascade() {
  return (
    <>
      <Topbar title="Regulatory Cascade" subtitle="9-step protocol — VARA / Federal law / FATF change → policies → SOPs → training → controls → audit close" />
      <div className="content">
        <div className="grid gx-4" style={{marginBottom:14}}>
          <StatCard tone="navy" label="ACTIVE CASCADES" value="2" sub="Step 4 + Step 7"/>
          <StatCard tone="green" label="CLOSED YTD" value="11" sub="all evidence sealed"/>
          <StatCard tone="amber" label="ON-RADAR" value="3" sub="next 90 days"/>
          <StatCard tone="red" label="OVERDUE TASKS" value="4" sub="across 1 cascade" tag="See CSC-2026-02" tagKind="red"/>
        </div>

        <Card title="CSC-2026-02 — VARA CRM Rulebook Rev. 4.2" sub="Effective May 18, 2026 · Impact: High · Step 4 of 9" pad={false}>
          <div style={{padding:16}}>
            <div className="pipeline">
              {[
                ['01','Layer 0 Detected','done','Mar 30'],
                ['02','Impact Assessment','done','Apr 02'],
                ['03','Policy Draft','done','Apr 18'],
                ['04','Board/CEO Approval','active','— ongoing'],
                ['05','SOPs Flagged','pending','—'],
                ['06','SOPs Updated','pending','—'],
                ['07','Staff Trained','pending','—'],
                ['08','Controls Tested','pending','—'],
                ['09','Audit Closed','pending','—'],
              ].map(([n, t, k, dt], i) => (
                <div key={i} className={`pipe-step ${k==='done'?'done':k==='active'?'active':''}`}>
                  <div className="n">STEP {n}</div>
                  <div className="t">{t}</div>
                  <div className="meta-step">{dt}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', borderTop:'1px solid var(--border)'}}>
            <div style={{padding:14, borderRight:'1px solid var(--border)'}}>
              <div className="meta" style={{fontWeight:600, letterSpacing:1, marginBottom:8}}>AFFECTED POLICIES · 4</div>
              {['L1-AML','L1-RAS','L2-AML','L2-ONB'].map(p => <div key={p} className="mono-id" style={{padding:'4px 0'}}>{p}</div>)}
            </div>
            <div style={{padding:14, borderRight:'1px solid var(--border)'}}>
              <div className="meta" style={{fontWeight:600, letterSpacing:1, marginBottom:8}}>AFFECTED SOPS · 3</div>
              {['L3-F02','L3-F04','L3-F11'].map(p => <div key={p} className="mono-id" style={{padding:'4px 0'}}>{p}</div>)}
            </div>
            <div style={{padding:14}}>
              <div className="meta" style={{fontWeight:600, letterSpacing:1, marginBottom:8}}>AFFECTED CONTROLS · 6</div>
              {['C-K01','C-K02','C-K03','C-K04','C-AML07','C-TR02'].map(p => <div key={p} className="mono-id" style={{padding:'4px 0', display:'inline-block', marginRight:16}}>{p}</div>)}
            </div>
          </div>
        </Card>

        <div className="grid gx-2" style={{marginTop:14}}>
          <Card title="CSC-2026-01 — PDPL Amendment" sub="Effective Apr 04, 2026 · Step 7 of 9 · Staff training in progress" pad={false}>
            <div style={{padding:16}}>
              <div className="pipeline">
                {['Detected','Impact','Policy','Approve','SOPs Flag','SOPs Upd','Training','Test','Close'].map((t, i) => (
                  <div key={i} className={`pipe-step ${i<6?'done':i===6?'active':''}`}>
                    <div className="n">STEP {String(i+1).padStart(2,'0')}</div>
                    <div className="t">{t}</div>
                    <div className="meta-step">{i<6?'✓':i===6?'78% complete':'—'}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Cascade History — closed events YTD" pad={false}>
            {[
              ['CSC-2025-09','VARA MIR Rev 3.1','Closed Dec 14','green'],
              ['CSC-2025-10','FATF Rec.16 update','Closed Jan 22','green'],
              ['CSC-2025-11','Sanctions list — UAE TFS','Closed Feb 03','green'],
              ['CSC-2025-12','Federal 20/2018 Art. 16 clarification','Closed Mar 11','green'],
            ].map(([id, n, dt, k], i) => (
              <div className="hover-row" key={i}>
                <span className="mono-id">{id}</span>
                <div style={{flex:1, fontSize:12.5}}>{n}</div>
                <span className="meta">{dt}</span>
                <Badge kind={k}>Sealed</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
}

function Incidents() {
  return (
    <>
      <Topbar title="Incident Manager" subtitle="Operational · AML · Cyber · Customer · Regulatory — VARA notification tracking" />
      <div className="content">
        <div className="grid g-stat">
          <StatCard tone="red" label="P1 — CRITICAL" value="0" sub="last 30 days" tag="Auto-notify in 15min" tagKind="green"/>
          <StatCard tone="amber" label="P2 — HIGH" value="2" sub="open"/>
          <StatCard tone="blue" label="P3 — MEDIUM" value="5" sub="open"/>
          <StatCard tone="navy" label="P4 — LOW" value="9" sub="open"/>
          <StatCard tone="green" label="CLOSED MTD" value="14" sub="avg 3.2 days"/>
          <StatCard tone="purple" label="VARA NOTIFIED" value="0" sub="this quarter"/>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.7fr 1fr'}}>
          <Card pad={false} title="Open Incidents" actions={<>
            <button className="btn sm" onClick={() => window.toast('Filter by category (Operational · AML · Cyber · Customer · Regulatory)', 'info')}><I.Filter style={{width:12,height:12}}/> Category</button>
            <button className="btn sm gold" onClick={() => newItemModal('Incident', [
              {key:'title', label:'Incident title'},
              {key:'cat', label:'Category', type:'select', options:['Operational','AML/Compliance','Cybersecurity','Customer-Impact','Regulatory']},
              {key:'sev', label:'Severity', type:'select', options:['P1 — Critical','P2 — High','P3 — Medium','P4 — Low']},
              {key:'desc', label:'What happened?', type:'textarea'},
              {key:'flow', label:'Linked flow', placeholder:'e.g. F02 (optional)'},
              {key:'vara', label:'VARA notification likely?', type:'select', options:['Unknown — MLRO to assess','Yes','No']},
            ])}><I.Plus style={{width:12,height:12}}/> Report Incident</button>
          </>}>
            <table className="tbl">
              <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Severity</th><th>Reported</th><th>Owner</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  ['INC-2026-018','Sumsub webhook delay 14 min','Operational','P2','12h ago','OPS','amber','Under Investigation'],
                  ['INC-2026-017','Chainalysis alert volume spike','AML','P2','1d ago','MLRO (TBC)','red','Escalated'],
                  ['INC-2026-016','Failed login burst — IP block triggered','Cyber','P3','2d ago','CISO (TBC)','red','Escalated'],
                  ['INC-2026-015','Customer complaint — withdrawal delay','Customer','P3','3d ago','CX Lead','amber','Under Investigation'],
                  ['INC-2026-014','goAML portal session expired during STR draft','Regulatory','P3','4d ago','MLRO (TBC)','blue','Remediated'],
                  ['INC-2026-013','RDS read replica lag > 200ms','Operational','P4','5d ago','CISO (TBC)','blue','Remediated'],
                  ['INC-2026-012','Zand CSV column shift (mapping update)','Operational','P4','6d ago','Finance','green','Closed'],
                ].map(([id, t, cat, sev, dt, own, k, st], i) => (
                  <tr key={i}>
                    <td><span className="mono-id">{id}</span></td>
                    <td><b>{t}</b></td>
                    <td className="secondary">{cat}</td>
                    <td><Badge kind={sev==='P1'?'red':sev==='P2'?'red':sev==='P3'?'amber':'blue'}>{sev}</Badge></td>
                    <td className="secondary">{dt}</td>
                    <td className="secondary">{own}</td>
                    <td><Badge kind={k}>{st}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div className="grid" style={{gap:14}}>
            <Card title="Escalation Matrix" sub="Auto-notification rules · per category" pad={false}>
              {[
                ['P1 · Any','CEO + COO + relevant officer','within 15 min','red'],
                ['P1 · AML','MLRO + VARA filing flag','within 15 min','red'],
                ['P1 · Cyber','CISO + AWS WAF lock','within 15 min','red'],
                ['P2 · Any','Function head','within 1h','amber'],
                ['P3 · Any','Function head','within 4h','amber'],
                ['P4 · Any','Owner only','within 1d','blue'],
              ].map(([cat, who, sla, k], i) => (
                <div className="hover-row" key={i}>
                  <Badge kind={k} dot={false}>{cat}</Badge>
                  <div style={{flex:1, fontSize:12}}>{who}</div>
                  <span className="meta">{sla}</span>
                </div>
              ))}
            </Card>

            <Card title="VARA Notification Tracker" pad={false}>
              <div style={{padding:18, textAlign:'center'}}>
                <div style={{fontSize:32, fontWeight:700, color:'var(--status-green)'}}>0</div>
                <div className="meta" style={{marginTop:4}}>Notifications this quarter</div>
                <div className="muted" style={{fontSize:11.5, marginTop:10, padding:10, background:'#F0FDF4', borderRadius:6}}>
                  Last notification: <b>Dec 04, 2025</b> · INC-2025-041 (Cyber P1, false-positive) · Filed in 14 min.
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Risks, Controls, Cascade, Incidents });
