import React, { useState } from "react";

const Home = () => {
	const [tasks, setTasks] = useState([]);
	const [inputValue, setInputValue] = useState("");

	const handleKeyDown = (event) => {
		if (event.key === "Enter" && inputValue.trim() !== "") {
			setTasks([...tasks, inputValue]);
			setInputValue("");
		}
	};

	const deleteTask = (indexToDelete) => {
		setTasks(tasks.filter((task, index) => index !== indexToDelete));
	};

	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-6">

					<h1 className="title text-center">To do list</h1>

					<div className="card shadow">
						<input
							type="text"
							className="form-control border-0"
							placeholder="¿Qué necesitas hacer?"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onKeyDown={handleKeyDown}
						/>

						<ul className="list-group list-group-flush">
							{tasks.length === 0 ? (
								<li className="list-group-item text-muted">
									No hay tareas, añadir tareas
								</li>
							) : (
								tasks.map((task, index) => (
									<li
										key={index}
										className="list-group-item task-item"
									>
										<span>{task}</span>

										<button
											className="delete-btn"
											onClick={() => deleteTask(index)}
										>
											&times;
										</button>
									</li>
								))
							)}
						</ul>

						<div className="footer">
							{tasks.length}{" "}
							{tasks.length === 1
								? "tarea pendiente"
								: "tareas pendientes"}
						</div>
					</div>

				</div>
			</div>
		</div>
	);
};

export default Home;