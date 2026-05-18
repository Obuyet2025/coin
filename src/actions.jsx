// Common interaction handlers

const go = (route) => { window.location.hash = '#/' + route; };

// Generic "New X" modal
function newItemModal(kind, fields, onSubmit) {
  const id = 'new-' + Math.random().toString(36).slice(2, 8);
  window.openModal({
    title: `New ${kind}`,
    sub: `All fields validated against the platform schema`,
    confirmText: `Create ${kind}`,
    body: ({ close }) => (
      <form id={id} onSubmit={(e) => { e.preventDefault(); }}>
        {fields.map(f => (
          <div className="field" key={f.key}>
            <label>{f.label}</label>
            {f.type === 'select' ? (
              <select name={f.key} defaultValue={f.default || ''}>
                <option value="">Select…</option>
                {f.options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea name={f.key} placeholder={f.placeholder} defaultValue={f.default || ''}></textarea>
            ) : (
              <input name={f.key} type={f.type || 'text'} placeholder={f.placeholder} defaultValue={f.default || ''}/>
            )}
            {f.hint && <div className="field-hint">{f.hint}</div>}
          </div>
        ))}
      </form>
    ),
    onConfirm: () => {
      window.toast(`${kind} created — pending owner & approval chain`, 'success', 'Logged in audit trail');
      onSubmit && onSubmit();
    }
  });
}

// Approve / reject helpers used by approval detail
function approvalAction(action, id) {
  if (action === 'approve') {
    window.confirmAction({
      title: `Approve ${id}?`,
      sub: 'This will advance the approval chain to the next step.',
      message: 'You are approving on behalf of the CEO role. Action is permanently logged to the immutable audit trail.',
      confirmText: 'Approve & advance',
      onConfirm: () => {
        window.toast(`${id} approved — routed to Board for quorum`, 'success', 'Audit log entry written');
        setTimeout(() => go('approvals'), 800);
      }
    });
  } else if (action === 'reject') {
    window.openModal({
      title: `Reject ${id}?`,
      sub: 'Provide a rejection rationale. Required for audit.',
      danger: true,
      confirmText: 'Reject',
      body: <div className="field"><label>Rejection note (required)</label><textarea placeholder="Reason for rejection…"></textarea></div>,
      onConfirm: () => {
        window.toast(`${id} rejected — requester notified`, 'error', 'Chain terminated · audit log written');
        setTimeout(() => go('approvals'), 800);
      }
    });
  } else if (action === 'changes') {
    window.openModal({
      title: `Request changes on ${id}?`,
      sub: 'Will return to the previous step with your annotated comments.',
      confirmText: 'Send back for changes',
      body: <div className="field"><label>Change request</label><textarea placeholder="What needs to change?"></textarea></div>,
      onConfirm: () => {
        window.toast(`${id} returned to previous step`, 'warn', 'Drafter has been notified');
        setTimeout(() => go('approvals'), 800);
      }
    });
  } else if (action === 'delegate') {
    window.openModal({
      title: `Delegate ${id}?`,
      sub: 'Assign this step to another named user. Logged with reason.',
      confirmText: 'Delegate',
      body: (
        <div>
          <div className="field"><label>Delegate to</label>
            <select><option>Y. Riahi (COO)</option><option>M. Hassan (CCO)</option><option>O. Demir (CFO)</option></select>
          </div>
          <div className="field"><label>Reason (required for audit)</label>
            <textarea placeholder="e.g. travel · OOO until Friday"></textarea>
          </div>
        </div>
      ),
      onConfirm: () => window.toast(`${id} delegated`, 'info', 'Reason logged in audit trail'),
    });
  } else if (action === 'escalate') {
    window.confirmAction({
      title: `Escalate ${id}?`,
      sub: 'Bypasses current approver. Notifies their line manager.',
      message: 'Escalation will notify the COO and is permanently recorded in the audit trail.',
      confirmText: 'Escalate',
      danger: true,
      onConfirm: () => window.toast(`${id} escalated to COO`, 'warn', 'Auto-notification sent'),
    });
  }
}

// Acknowledge
function acknowledgeDoc(id) {
  window.confirmAction({
    title: `Acknowledge ${id}?`,
    sub: 'You confirm you have read and understood this document.',
    message: 'Your acknowledgment is digitally signed with your role and timestamp, and recorded in the immutable audit trail.',
    confirmText: 'I acknowledge',
    onConfirm: () => window.toast(`Acknowledged ${id}`, 'success', 'Signed at ' + new Date().toLocaleTimeString())
  });
}

Object.assign(window, { go, newItemModal, approvalAction, acknowledgeDoc });
