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
import { create, edit as editTodo } from '@/routes/todos';
import { type Todo } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useConnectionStatus, useEchoPublic } from '@laravel/echo-react';
import { PencilIcon, PlusIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import DeleteTodoDialog from './_delete';

const TodosPage = ({ todos: initialTodos }: { todos: Todo[] }) => {
    const [todos, setTodos] = useState<Todo[]>(initialTodos);
    const status = useConnectionStatus();

    useEchoPublic('todos', 'TodoUpdated', (e: { todo: Todo }) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => (todo.id === e.todo.id ? e.todo : todo)),
        );
    });

    useEchoPublic('todos', 'TodoCreated', (e: { todo: Todo }) => {
        setTodos((prevTodos) => {
            // Check if todo already exists
            const exists = prevTodos.some((todo) => todo.id === e.todo.id);
            if (exists) {
                return prevTodos;
            }
            return [e.todo, ...prevTodos];
        });
    });

    useEchoPublic('todos', 'TodoDeleted', (e: { todoId: number }) => {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== e.todoId),
        );
    });

    useEffect(() => {
        setTodos(initialTodos);
    }, [initialTodos]);

    return (
        <AppLayout>
            <Head title="Todos" />
            <Heading
                title="Todos"
                description={`Broadcast connection status: ${status.toString().toUpperCase()}`}
                action={
                    <Button asChild>
                        <Link href={create().url}>
                            <PlusIcon /> Add Todo
                        </Link>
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
                                        <div className="flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link href={editTodo(todo)}>
                                                    <PencilIcon />
                                                </Link>
                                            </Button>
                                            <DeleteTodoDialog todo={todo} />
                                        </div>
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
