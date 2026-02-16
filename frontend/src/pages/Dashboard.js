import { useEffect, useState } from "react";
import { getTasks, createTask, completeTask } from "../services/taskService";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [scheduledTime, setScheduledTime] = useState("");

    const handleLogout = () => {
        localStorage.clear();
        window.location.reload();
    };

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            console.error("Failed to fetch tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
        const interval = setInterval(fetchTasks, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();

        if (!title.trim() || !scheduledTime) {
            alert("Title and scheduled time are required");
            return;
        }

        try {
            await createTask({
                title,
                description,
                scheduled_time: new Date(scheduledTime).toISOString(),
            });

            setTitle("");
            setDescription("");
            setScheduledTime("");
            fetchTasks();
        } catch (error) {
            console.error("Create failed:", error);
            alert("Failed to create task");
        }
    };

    const handleComplete = async (id) => {
        try {
            await completeTask(id);
            fetchTasks();
        } catch (error) {
            console.error("Complete failed:", error);
            alert("Failed to mark completed");
        }
    };

    return (
        <div className="container">
            <h2>Task Dashboard</h2>

            <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
                Logout
            </button>

            <form onSubmit={handleCreate}>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Task title"
                />

                <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description"
                />

                <input
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                />

                <button type="submit">Create Task</button>
            </form>

            <hr />

            {tasks.length === 0 && <p>No tasks yet.</p>}

            {tasks.map((task) => (
                <div key={task.id} className="task-card">
                    <h4>{task.title}</h4>
                    <p>{task.description}</p>

                    <p>
                        Status:{" "}
                        <span className={`status ${task.status}`}>
                            {task.status}
                        </span>
                    </p>

                    <p>Retries: {task.retry_count}</p>

                    {task.status !== "completed" && (
                        <button onClick={() => handleComplete(task.id)}>
                            Mark Completed
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Dashboard;
