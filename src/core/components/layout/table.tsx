
import '../../styles/table.css';
import type { ITask } from "@/core/interfaces/task.interface";
import { useEffect, useState } from "react";
import TaskList from "../taskList";
import { taskService } from "@/core/services/task.service";
import { useToast } from '@/core/hooks/useToastAlert';


export default function Table() {
    const [tasks, setTasks] = useState<ITask[]>([]);
    const [input, setInput] = useState("");
    const { showToast } = useToast();
    const addTask = () => {
        if (input.trim() === "") return;
        const task = { id: Date.now(), text: input.trim(), completed: false };
        setTasks([
            ...tasks,
            task
        ]);

        const res =taskService.saveTask(task);

        showToast(res.message, res.success ? 'success' : 'error');

        setInput("");
    };
    const fetchTasks = async () => {
        const storedTasks = taskService.getTasks();
        showToast(storedTasks.message, storedTasks.success ? 'success' : 'error');
        setTasks(storedTasks.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);
    return (
        <div className="task-list-container">
            <div className="task-list-section">
                <div className="task-list-header">
                    <h2 className="task-list-title">Asignar Tareas</h2>
                    <div className="task-input-row">
                        <input
                            className="task-input"
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Nueva tarea"
                        />
                        <button onClick={addTask}>Agregar</button>
                    </div>
                </div>
                <div className="task-list-body">
                    <TaskList tasks={tasks} setTasks={setTasks} />
                </div>
            </div>
        </div>
    );
}