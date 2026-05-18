// Document Register + Document Detail

const DOCS = [
  // Level 1 — Board Policies
  ['L1-AML','AML / CFT Policy',1,'Board Policy','3.0','Approved','MLRO','Board Only',365,'green'],
  ['L1-RAS','Risk Appetite Statement',1,'Board Policy','—','Draft','CEO','Restricted',365,'amber'],
  ['L1-SAN','Sanctions & TFS Policy',1,'Board Policy','1.4','In Review','MLRO','Restricted',365,'blue'],
  ['L1-3LD','Three Lines of Defence Policy',1,'Board Policy','2.0','Approved','CEO','Restricted',365,'green'],
  ['L1-PDPL','Data Protection & Privacy (PDPL)',1,'Board Policy','—','Draft','CISO (TBC)','Restricted',365,'red'],
  ['L1-COI','Conflict of Interest Policy',1,'Board Policy','—','Draft','CEO','Restricted',365,'amber'],
  ['L1-WB','Whistleblowing Policy',1,'Board Policy','1.1','In Review','HR','Internal',730,'blue'],
  ['L1-BCP','Business Continuity & DR Policy',1,'Board Policy','—','Draft','CISO (TBC)','Restricted',365,'red'],
  ['L1-REM','Remuneration Policy',1,'Board Policy','1.0','Approved','HR','Restricted',730,'green'],
  // Level 2 — Op Policies (showing 6 of 15)
  ['L2-ONB','Customer Onboarding Op Policy',2,'Op Policy','—','Draft','CCO','Confidential',365,'amber'],
  ['L2-TRX','Trade Execution Op Policy',2,'Op Policy','—','Draft','COO','Confidential',365,'amber'],
  ['L2-INFOSEC','Information Security Op Policy',2,'Op Policy','—','Draft','CISO (TBC)','Restricted',365,'red'],
  ['L2-FIN','Financial Controls Op Policy',2,'Op Policy','—','Draft','CFO','Confidential',365,'amber'],
  ['L2-HR','HR Op Policy',2,'Op Policy','1.0','In Review','HR','Confidential',365,'blue'],
  ['L2-OUT','Outsourcing & Vendor Management',2,'Op Policy','—','Draft','COO','Confidential',365,'amber'],
  // Level 3 — SOPs (showing 5 of 15)
  ['L3-F02','SOP — KYC / AML Onboarding (F02)',3,'SOP','0.3','Draft','MLRO (TBC)','Confidential',365,'red'],
  ['L3-F05','SOP — Trade Order Execution (F05)',3,'SOP','0.5','In Review','OPS','Confidential',365,'blue'],
  ['L3-F08','SOP — Customer Complaints (F08)',3,'SOP','0.6','In Review','CX Lead','Confidential',365,'blue'],
  ['L3-F14','SOP — Treasury & Capital (F14)',3,'SOP','1.2','Approved','CFO','Confidential',365,'green'],
  ['L3-F15','SOP — HR Lifecycle (F15)',3,'SOP','—','Draft','HR','Confidential',365,'amber'],
  // Level 4 — Work Instructions (showing 4 of 8)
  ['L4-WI-01','WI — Sumsub KYC',4,'Work Instruction','2.1','Approved','OPS','Internal',180,'green'],
  ['L4-WI-04','WI — Chainalysis KYT Alert Handling',4,'Work Instruction','1.0','Approved','Compliance Ops','Internal',180,'green'],
  ['L4-WI-05','WI — goAML STR Filing',4,'Work Instruction','—','Draft','MLRO (TBC)','Restricted',180,'red'],
  ['L4-WI-07','WI — Staff Departure Access Revocation',4,'Work Instruction','1.0','Approved','HR + IT','Internal',180,'green'],
];

function Documents() {
  const [level, setLevel] = React.useState('all');
  const filtered = DOCS.filter(d => level==='all' || d[2] === Number(level));
  return (
    <>
      <Topbar title="Document Register" subtitle="47 documents · 4-level McCoin policy hierarchy — VARA inspection-ready" />
      <div className="content">
        <div className="grid gx-5" style={{marginBottom:14}}>
          <StatCard tone="navy" label="TOTAL" value="47" sub="all levels"/>
          <StatCard tone="green" label="APPROVED" value="6" sub="13%"/>
          <StatCard tone="blue" label="IN REVIEW" value="5" sub="awaiting approval"/>
          <StatCard tone="amber" label="DRAFT" value="11" sub="owner working"/>
          <StatCard tone="red" label="OWNER TBC" value="6" sub="MLRO+CISO seats" tag="Blocks 6 docs" tagKind="red"/>
        </div>

        <Card pad={false}>
          <div style={{padding:'12px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:14, alignItems:'center'}}>
            <div style={{display:'flex', gap:4}}>
              {[
                ['all','All',47],['1','Level 1 — Board',9],['2','Level 2 — Op',15],['3','Level 3 — SOPs',15],['4','Level 4 — WI',8]
              ].map(([k, l, n]) => (
                <button key={k} className={`btn sm ${level===k?'primary':''}`} onClick={()=>setLevel(k)}>{l} <span className="mono" style={{opacity:0.6}}>· {n}</span></button>
              ))}
            </div>
            <div style={{marginLeft:'auto', display:'flex', gap:8, alignItems:'center'}}>
              <button className="btn sm" onClick={() => window.toast('Filter by status (Draft, In Review, Approved, Superseded, Archived)', 'info')}><I.Filter style={{width:12,height:12}}/> Status</button>
              <button className="btn sm" onClick={() => window.toast('Classification: Public, Internal, Confidential, Restricted, Board Only', 'info')}><I.Lock style={{width:12,height:12}}/> Classification</button>
              <button className="btn sm gold" onClick={() => newItemModal('Document', [
                {key:'level', label:'Hierarchy level', type:'select', options:['Level 1 — Board Policy','Level 2 — Op Policy','Level 3 — SOP','Level 4 — Work Instruction']},
                {key:'title', label:'Title'},
                {key:'owner', label:'Owner (drafter)', type:'select', options:['MLRO','CCO','COO','CISO','CFO','HR','OPS']},
                {key:'class', label:'Classification', type:'select', options:['Public','Internal','Confidential','Restricted','Board Only']},
                {key:'vara', label:'VARA reference', placeholder:'optional'},
                {key:'cycle', label:'Review cycle (days)', type:'number', default:'365'},
                {key:'ack', label:'Requires acknowledgment?', type:'select', options:['Yes','No']},
              ])}><I.Plus style={{width:12,height:12}}/> New Document</button>
            </div>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>ID</th><th>Title</th><th>Level</th><th>Type</th><th>Version</th><th>Owner</th><th>Classification</th><th>Status</th><th>Review cycle</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(([id, title, lvl, type, ver, status, owner, cls, cycle, tone], i) => (
                <tr key={i} style={{cursor:'pointer'}} onClick={() => go('document-detail')}>
                  <td><span className="mono-id" style={{color:'var(--text)', fontWeight:600}}>{id}</span></td>
                  <td><b>{title}</b></td>
                  <td><Badge kind="tier">L{lvl}</Badge></td>
                  <td className="secondary">{type}</td>
                  <td className="mono-id">{ver}</td>
                  <td style={{color: owner.includes('TBC') ? 'var(--status-red)' : 'var(--text)', fontWeight:500}}>{owner}</td>
                  <td><Badge kind={cls==='Board Only'?'purple':cls==='Restricted'?'amber':cls==='Confidential'?'blue':'green'}>{cls}</Badge></td>
                  <td><Badge kind={tone}>{status}</Badge></td>
                  <td className="secondary">{cycle}d</td>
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

function DocumentDetail() {
  return (
    <>
      <Topbar title="L1-AML — AML / CFT Policy" subtitle="Level 1 Board Policy · Approved v3.0 · Mandatory acknowledgment required" />
      <div className="content">
        <div className="hero" style={{display:'flex', gap:24}}>
          <div style={{flex:1}}>
            <div className="crumbs">DOCUMENT REGISTER  /  LEVEL 1  /  <span>L1-AML — AML / CFT Policy</span></div>
            <h2 style={{marginTop:6}}>AML / CFT Policy</h2>
            <p className="muted" style={{maxWidth:680, marginTop:6}}>
              Defines McCoin's framework for Anti-Money-Laundering and Counter-Financing-of-Terrorism in line with VARA CRM Rulebook, Federal Decree-Law 20/2018, and FATF Recommendation 16. Sole MLRO approval required.
            </p>
            <div style={{display:'flex', gap:8, marginTop:14, flexWrap:'wrap'}}>
              <Badge kind="green">Status: Approved</Badge>
              <Badge kind="purple">Board Only</Badge>
              <Badge kind="amber">Acknowledgment required</Badge>
              <Badge>Version 3.0</Badge>
              <Badge>Owner: MLRO (TBC)</Badge>
              <Badge>Approver: Board (5 of 5)</Badge>
              <Badge>Next review: Sep 14, 2026</Badge>
            </div>
          </div>
          <div style={{display:'flex', gap:8, alignItems:'flex-start'}}>
            <button className="btn" onClick={() => window.print()}><I.Print style={{width:12,height:12}}/> Print</button>
            <button className="btn" onClick={() => window.toast('Opened version history · 4 versions', 'info')}><I.Eye style={{width:12,height:12}}/> Versions</button>
            <button className="btn primary" onClick={() => window.confirmAction({
              title: 'Start review cycle for L1-AML?',
              sub: 'Annual review · MLRO will be assigned a review task.',
              message: 'A review task will be created on the MLRO Personal Workspace with a 30-day SLA before the next_review_date escalates.',
              confirmText: 'Start review',
              onConfirm: () => window.toast('Review cycle opened', 'success', 'MLRO notified · next_review_date locked')
            })}><I.Refresh style={{width:12,height:12}}/> Start Review</button>
          </div>
        </div>

        <div className="grid gx-2" style={{marginTop:14, gridTemplateColumns:'1.4fr 1fr'}}>
          <div className="grid" style={{gap:14}}>
            <Card title="Document Preview" sub="Read-only · v3.0 PDF stored in AWS S3" pad={false}>
              <div style={{margin:14, background:'#FAFAF7', border:'1px solid var(--border)', borderRadius:8, padding:'40px 36px', minHeight:240}}>
                <div style={{textAlign:'center', borderBottom:'1px solid var(--border)', paddingBottom:14, marginBottom:14}}>
                  <div className="mono" style={{fontSize:9, color:'var(--text-3)', letterSpacing:2}}>McCOIN VIRTUAL ASSETS L.L.C.  ·  CONFIDENTIAL  ·  BOARD ONLY</div>
                  <h2 style={{margin:'10px 0 4px', fontSize:18}}>AML / CFT Policy</h2>
                  <div className="meta">Level 1 Board Policy · Version 3.0 · Approved 14 March 2026</div>
                </div>
                <h4 style={{margin:'0 0 4px'}}>1. Purpose &amp; Scope</h4>
                <p className="muted" style={{margin:0}}>This Policy establishes McCoin's obligation to detect, deter, and report Money Laundering, Terrorism Financing, Proliferation Financing, and related sanctions violations in all interactions with retail customers under VARA licence 1206677.</p>
                <h4 style={{margin:'14px 0 4px'}}>2. Governing Authority</h4>
                <p className="muted" style={{margin:0}}>The Money Laundering Reporting Officer ("MLRO") is the sole authority for approval of suspicious transaction reports submitted via goAML to the UAE Financial Intelligence Unit. This authority is not delegable.</p>
                <h4 style={{margin:'14px 0 4px'}}>3. Risk-Based Approach</h4>
                <p className="muted" style={{margin:0}}>Customer risk is assessed at onboarding (F02), monitored continuously (F11), and refreshed at the cycles defined in the SOP catalogue…</p>
                <div className="meta" style={{textAlign:'right', marginTop:18}}>Page 1 of 24  ·  Continue reading →</div>
              </div>
            </Card>

            <Card title="Linked Operational Objects" sub="Documents this policy governs" pad={false}>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr'}}>
                <div style={{padding:14, borderRight:'1px solid var(--border)'}}>
                  <div className="meta" style={{marginBottom:8, fontWeight:600, letterSpacing:1}}>FLOWS · 5</div>
                  {['F02','F04','F07','F09','F11'].map(id => (
                    <div key={id} style={{display:'flex', gap:8, padding:'5px 0', alignItems:'center', fontSize:12.5}}>
                      <span className="mono-id">{id}</span>
                      <span style={{flex:1}}>{id==='F02'?'KYC/AML Onboarding':id==='F04'?'Account Activation':id==='F07'?'Travel Rule Verification':id==='F09'?'Account Refresh & Offboarding':'Compliance Monitoring'}</span>
                    </div>
                  ))}
                </div>
                <div style={{padding:14}}>
                  <div className="meta" style={{marginBottom:8, fontWeight:600, letterSpacing:1}}>OP POLICIES · 2  ·  SOPS · 5</div>
                  {['L2-ONB','L2-AML','L3-F02','L3-F04','L3-F07'].map(id => (
                    <div key={id} style={{display:'flex', gap:8, padding:'5px 0', alignItems:'center', fontSize:12.5}}>
                      <span className="mono-id">{id}</span><span style={{flex:1}} className="secondary">implements</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="grid" style={{gap:14, alignSelf:'start'}}>
            <Card title="Acknowledgments" sub="42 of 47 in-scope users have acknowledged v3.0" pad={false}>
              <div style={{padding:14}}>
                <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:14}}>
                  <div style={{fontSize:32, fontWeight:700}}>89<span style={{fontSize:14, color:'var(--text-3)'}}>%</span></div>
                  <div style={{flex:1}}><ProgressBar value={89} tone="green" thick/></div>
                </div>
                {[
                  ['Acknowledged on time','38','green'],
                  ['Acknowledged late (after +3d)','4','amber'],
                  ['Outstanding (1 reminder sent)','3','amber'],
                  ['Outstanding (escalated to mgr)','2','red'],
                ].map(([l, v, k], i) => (
                  <div className="hover-row" key={i} style={{padding:'8px 0'}}>
                    <div style={{flex:1, fontSize:12.5}}>{l}</div>
                    <Badge kind={k}>{v}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Approval Chain" pad={false}>
              <div style={{padding:14}}>
                {[
                  ['Owner (MLRO) — Draft submit', 'Mar 02', 'green'],
                  ['MLRO — Final policy review', 'Mar 06', 'green'],
                  ['CEO — Executive review', 'Mar 09', 'green'],
                  ['Board — Quorum approval (5/5)', 'Mar 14', 'green'],
                ].map(([t, d, k], i) => (
                  <div key={i} style={{display:'flex', gap:10, padding:'8px 0', alignItems:'center', borderTop:i>0?'1px solid var(--border)':'none'}}>
                    <div style={{width:22, height:22, borderRadius:'50%', background:'var(--status-green)', color:'#fff', display:'grid', placeItems:'center'}}>
                      <I.Check style={{width:12, height:12}}/>
                    </div>
                    <div style={{flex:1, fontSize:12.5}}>{t}</div>
                    <div className="mono-id">{d}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Version History" pad={false}>
              {[
                ['3.0','Mar 14, 2026','MLRO','Adopted FATF Rec.16 updates','green'],
                ['2.4','Nov 02, 2025','MLRO','Sanctions list expanded','neutral'],
                ['2.0','May 18, 2025','MLRO','Initial VARA-aligned redraft','neutral'],
                ['1.2','Jan 04, 2025','MLRO','Pre-license baseline','neutral'],
              ].map(([v, d, by, note, k], i) => (
                <div className="hover-row" key={i}>
                  <span className="mono-id" style={{minWidth:42, fontWeight:600}}>v{v}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12.5}}>{note}</div>
                    <div className="meta">{d} · {by}</div>
                  </div>
                  {k==='green' ? <Badge kind="green">Current</Badge> : <button className="btn sm">Open</button>}
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Documents, DocumentDetail, DOCS });
