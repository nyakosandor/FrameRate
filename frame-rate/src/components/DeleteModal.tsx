import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  type?: 'film' | 'series';
}

export function DeleteModal({ isOpen, onClose, onConfirm, title, type = 'film' }: DeleteModalProps) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-zinc-900 rounded-xl border border-zinc-800 w-full max-w-sm p-6 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-500/10 mb-4">
            <AlertTriangle className="h-6 w-6 text-red-500" />
          </div>
          
          <h3 className="text-lg font-semibold text-zinc-100 mb-2">
            Delete {type === 'film' ? 'Film' : 'Series'}
          </h3>
          <p className="text-zinc-400 text-sm mb-6">
            Are you sure you want to delete "<span className="text-zinc-200">{title}</span>"? This action cannot be undone.
          </p>
          
          <div className="flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              onClick={handleConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
