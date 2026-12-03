import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, ariaLabel = 'Dialog' }) => {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="modal-overlay"
      aria-label={ariaLabel}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="modal-content">
        <button className="modal-close" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
