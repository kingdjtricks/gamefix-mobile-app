interface DeleteAccountDialogProps {
  open: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteAccountDialog({ open, onCancel, onConfirm }: DeleteAccountDialogProps) {
  if (!open) return null

  return (
    <div className="modal-backdrop" role="presentation" onClick={onCancel}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-account-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="delete-account-title">Delete GameFix ID?</h2>
        <p>
          This permanently deletes your GameFix ID from this app, including shared XP and VIP tier on this device. This
          cannot be undone.
        </p>
        <div className="modal-actions">
          <button type="button" className="ghost-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="danger-btn" onClick={onConfirm}>
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
