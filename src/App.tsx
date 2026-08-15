import { TaskBoard } from "./components/TaskBoard";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Task Board</h1>
        <p className="app__subtitle">
          A tiny end-to-end demo app for the Cloud Agent environment.
        </p>
      </header>
      <main className="app__main">
        <TaskBoard />
      </main>
      <footer className="app__footer">
        Built with React + Vite + TypeScript
      </footer>
    </div>
  );
}
