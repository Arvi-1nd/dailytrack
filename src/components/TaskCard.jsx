function TaskCard(props) {
  return (
    <div>
      <input type="checkbox" />

      <h3>{props.title} </h3>
      <p>{props.description}</p>
      <p>priority: {props.priority}</p>
    </div>
  );
}

export default TaskCard;
