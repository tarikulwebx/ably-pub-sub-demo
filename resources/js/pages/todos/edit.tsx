import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { index, update } from '@/routes/todos';
import { type Todo } from '@/types';
import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeftIcon } from 'lucide-react';
import { useState } from 'react';

const EditTodoPage = ({ todo }: { todo: Todo }) => {
    const [completed, setCompleted] = useState(todo.completed);
    const handleCompletedChange = (value: boolean) => {
        setCompleted(value);
    };
    return (
        <AppLayout>
            <Head title="Edit Todo" />
            <Heading
                title="Edit Todo"
                className="my-8"
                action={
                    <Button asChild>
                        <Link href={index().url}>
                            {' '}
                            <ArrowLeftIcon /> Back to Todos
                        </Link>
                    </Button>
                }
            />

            <Card>
                <CardContent>
                    <Form
                        {...update.form(todo.id)}
                        options={{
                            preserveScroll: true,
                        }}
                        transform={(data) => ({
                            ...data,
                            completed: completed,
                        })}
                        className="space-y-6"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-3">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        type="text"
                                        name="title"
                                        defaultValue={todo.title}
                                        autoFocus
                                        required
                                    />
                                    <InputError message={errors.title} />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <Textarea
                                        name="description"
                                        defaultValue={todo.description}
                                    />
                                    <InputError message={errors.description} />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="completed">Completed</Label>
                                    <div>
                                        <label className="group inline-flex cursor-pointer items-center gap-2 select-none">
                                            <Checkbox
                                                id="completed"
                                                name="completed"
                                                checked={completed}
                                                onCheckedChange={
                                                    handleCompletedChange
                                                }
                                                className="peer"
                                            />{' '}
                                            <span className="text-sm text-muted-foreground transition-colors peer-data-[state=checked]:font-medium peer-data-[state=checked]:text-green-600">
                                                The task is completed
                                            </span>
                                        </label>
                                    </div>
                                    <InputError message={errors.completed} />
                                </div>
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={processing}>
                                        {processing && <Spinner />}
                                        {processing
                                            ? 'Saving...'
                                            : 'Save Changes'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>
        </AppLayout>
    );
};

export default EditTodoPage;
