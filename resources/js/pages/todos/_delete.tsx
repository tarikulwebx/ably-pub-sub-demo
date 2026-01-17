import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { destroy } from '@/routes/todos';
import { type Todo } from '@/types';
import { Form, router } from '@inertiajs/react';
import { TrashIcon } from 'lucide-react';
import { useState } from 'react';

const DeleteTodoDialog = ({ todo }: { todo: Todo }) => {
    const [open, setOpen] = useState(false);

    const onSuccess = () => {
        setOpen(false);
        router.reload({ only: ['todos'] });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <TrashIcon />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. This will permanently
                        delete the todo and remove it from our servers.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Form
                        {...destroy.form(todo.id)}
                        options={{
                            preserveScroll: true,
                        }}
                        onSuccess={onSuccess}
                    >
                        {({ processing }) => (
                            <Button
                                variant="destructive"
                                type="submit"
                                disabled={processing}
                            >
                                {processing ? <Spinner /> : 'Delete'}
                            </Button>
                        )}
                    </Form>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default DeleteTodoDialog;
