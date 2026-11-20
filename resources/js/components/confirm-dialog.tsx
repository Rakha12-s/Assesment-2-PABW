import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type Props = { open: boolean; description: string; processing?: boolean; onConfirm: () => void; onOpenChange: (open: boolean) => void };

export function ConfirmDialog({ open, description, processing = false, onConfirm, onOpenChange }: Props) {
    return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent>
        <DialogHeader><DialogTitle>Konfirmasi Hapus</DialogTitle><DialogDescription>{description}</DialogDescription></DialogHeader>
        <DialogFooter className="gap-2"><DialogClose asChild><Button variant="secondary" disabled={processing}>Batal</Button></DialogClose>
            <Button variant="destructive" onClick={onConfirm} disabled={processing}>{processing ? 'Menghapus...' : 'Ya, hapus'}</Button>
        </DialogFooter>
    </DialogContent></Dialog>;
}
