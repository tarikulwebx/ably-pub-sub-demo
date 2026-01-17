<?php

namespace App\Http\Controllers;

use App\Events\TodoCreated;
use App\Events\TodoUpdated;
use App\Events\TodoDeleted;
use App\Models\Todo;
use App\Http\Requests\StoreTodoRequest;
use App\Http\Requests\UpdateTodoRequest;
use App\Http\Resources\TodoResource;
use Inertia\Inertia;

class TodoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('todos/index', [
            'todos' => TodoResource::collection(Todo::orderBy('id', 'desc')->take(10)->get()),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('todos/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTodoRequest $request)
    {
        $todo = Todo::create($request->validated());

        broadcast(new TodoCreated($todo))->toOthers();

        return to_route('todos.index')->with('success', 'Todo created successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Todo $todo)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Todo $todo)
    {
        return Inertia::render('todos/edit', [
            'todo' => new TodoResource($todo),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTodoRequest $request, Todo $todo)
    {
        $todo->update($request->validated());

        broadcast(new TodoUpdated($todo))->toOthers();

        return to_route('todos.index')->with('success', 'Todo updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Todo $todo)
    {
        $todoId = $todo->id;
        $todo->delete();

        broadcast(new TodoDeleted($todoId))->toOthers();

        return to_route('todos.index')->with('success', 'Todo deleted successfully');
    }
}
