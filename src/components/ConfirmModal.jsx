import {
  Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
} from '@mui/material';

export function ConfirmModal({ open, title, text, confirmLabel = 'Удалить', onConfirm, onClose, busy }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{text}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">Отмена</Button>
        <Button onClick={onConfirm} variant="contained" color="error" disabled={busy}>
          {busy ? 'Удаляем...' : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}