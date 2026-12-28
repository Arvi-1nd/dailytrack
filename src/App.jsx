import TaskCard from "./components/TaskCard";

function App() {
  return (
    <div>
      <h1>Welcome to DailyTrack</h1>
      <p>Manage your day. Build better habits.</p>
      <TaskCard
        title="Practice DSA"
        description="graphs and trees"
        priority="High"
      />
      <TaskCard
        title="SSC preparation"
        description="Maths and logical reasoning"
        priority="medium"
      />
      <TaskCard
        title="Carrom"
        description="singles cut and slice"
        priority="low"
      />
      <TaskCard
        title="content creation"
        description="comedy script"
        priority="low"
      />
    </div>
  );
}

export default App;
