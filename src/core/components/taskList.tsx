import type { ITask } from "@interfaces/task.interface";
import { taskService } from "../services/task.service";
import { useToast } from "../hooks/useToastAlert";


interface TaskProps {
    tasks: ITask[];
    setTasks: (tasks: ITask[]) => void;
}

export default function TaskList(props: TaskProps) {
    const { tasks, setTasks } = props;
    const { showToast } = useToast();

    const toggleTask = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
        const res = taskService.completeTask(id)
        showToast(res.message, res.success ? 'success' : 'error');

    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
        const res = taskService.deleteTask(id);
        showToast(res.message, res.success ? 'success' : 'error');
    };
    return <ul className="task-list">
        {tasks.map(task => (
            <li
                key={task.id}
                className="task-item"
            >
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                />
                <span
                    className={`task-text${task.completed ? ' completed' : ''}`}
                >
                    {task.text}
                </span>
                <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-task-btn"
                >
                    Eliminar
                </button>
            </li>
        ))}
        {tasks.length === 0 && (
            <li className="task-item empty">No hay tareas pendientes</li>
        )}
    </ul>;
}