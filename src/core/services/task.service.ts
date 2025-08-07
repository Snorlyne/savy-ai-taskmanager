import type { ITask } from "@interfaces/task.interface";
import type { IResponse } from "../interfaces/response.interface";

class TaskService {

    getTasks(): IResponse<ITask[]> {
        const tasks: ITask[] = []
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i)
            if (key) {
                const taskString = localStorage.getItem(key)
                if (taskString) {
                    const task = JSON.parse(taskString)
                    tasks.push(task)
                }
            }
        }
        return { success: true, message: 'Tareas obtenidas', data: tasks }
    }
    saveTask(task: ITask): IResponse<ITask[]> {
        localStorage.setItem(task.id.toString(), JSON.stringify(task))
        return { success: true, message: 'Tarea guardada', data: [task] }
    }

    completeTask(id: number): IResponse<ITask[]> {
        const idString = id.toString() || ""

        const taskString = localStorage.getItem(idString)


        if (!taskString) {
            return { success: false, message: 'Tarea no encontrada', data: [] }
        }

        const task = JSON.parse(taskString)

        task.completed = !task.completed

        localStorage.setItem(idString, JSON.stringify(task))
        return { success: true, message: 'Tarea actualizada', data: [task] }

    }

    deleteTask(id: number): IResponse<ITask[]> {
        localStorage.removeItem(id.toString())
        return { success: true, message: 'Tarea eliminada', data: [] }
    }
}

export const taskService = new TaskService() 