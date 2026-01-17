import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { edit as editTodo } from '@/routes/todos';
import { type Todo } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { PencilIcon, PlusIcon } from 'lucide-react';

const TodosPage = ({ todos }: { todos: Todo[] }) => {
    return (
        <AppLayout>
            <Head title="Todos" />
            <Heading
                title="Todos"
                action={
                    <Button>
                        <PlusIcon /> Add Todo
                    </Button>
                }
                className="my-8"
            />
            <Card>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Created At</TableHead>
                                <TableHead>Updated At</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {todos.map((todo) => (
                                <TableRow key={todo.id}>
                                    <TableCell className="font-medium">
                                        {todo.id}
                                    </TableCell>
                                    <TableCell>{todo.title}</TableCell>
                                    <TableCell>{todo.created_at}</TableCell>
                                    <TableCell>{todo.updated_at}</TableCell>
                                    <TableCell>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                        >
                                            <Link href={editTodo(todo)}>
                                                <PencilIcon />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AppLayout>
    );
};

export default TodosPage;
