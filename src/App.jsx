import { use, useEffect, useState } from 'react';
import './App.css';
import './index.css';
import editIcon from './assets/edit.png';
import deleteIcon from './assets/delete.png';
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

function App() {

  const [todos, setTodos] = useState({
    todo: [],
    inProgress: [],
    completed: []
  });
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  function openPopup() {
    setIsPopupOpen(true);
  }

  function closePopup() {
    setIsPopupOpen(false);
  }

  function addTodo() {
    const newTodo = {
      id: Date.now().toString(),
      title: title,
      description: description,
      status: "To Do"
    };

    setTodos(prev => ({
      ...prev,
      todo: [...prev.todo, newTodo]
    }));

    setTitle("");
    setDescription("");
    closePopup();
  }

  function deleteTodo(){
  }

  function editTodo(){
    
  }

  function handleDragEnd(result) {
    const { source, destination } = result;

    // If dropped outside
    if (!destination) return;

    const sourceCol = source.droppableId;
    const destCol = destination.droppableId;

    const sourceItems = Array.from(todos[sourceCol]);
    const destItems = Array.from(todos[destCol]);

    const [movedItem] = sourceItems.splice(source.index, 1);

    if (sourceCol === destCol) {
      // Reordering in same column
      sourceItems.splice(destination.index, 0, movedItem);

      setTodos(prev => ({
        ...prev,
        [sourceCol]: sourceItems
      }));
    } else {
      // Moving to another column
      destItems.splice(destination.index, 0, movedItem);

      setTodos(prev => ({
        ...prev,
        [sourceCol]: sourceItems,
        [destCol]: destItems
      }));
    }
  }

  return (
    <div className='page'>
      <div className='page-width'>
        {/* page header */}
        <div className="header">
          <h2>Todo App</h2>
          <button
            className="add-task"
            onClick={() => openPopup()}
          >Add Task</button>
        </div>

        {/* todo columns */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="columns">
            <Droppable droppableId='todo'>
              {(provided, snapshot) => (
                <div
                  className="column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={
                    {
                      transition: "transform 0.3s ease",
                      border: snapshot.isDraggingOver ?"2px dashed white":"none",
                    }
                  }
                >
                  <div className="column-header">
                    <h3>To Do</h3>
                    <h3>{todos["todo"].length}</h3>
                  </div>
                  <div className="todo-cards">
                    {
                      todos["todo"].length === 0 && (
                        <p className="no-todos-text">No Todo Tasks Yet</p>
                      )
                    }
                    {

                      todos["todo"].map((task, index) => {
                        return (
                          <Draggable
                            key={task.id}
                            draggableId={task.id.toString()}
                            index={index}
                          >
                            {(provided) => (
                              <div className="todo-card"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <h3 className="todo-heading">{task.title}</h3>
                                <p className="todo-description">{task.description}</p>
                                <div className="todo-actions">
                                  <button onClick={()=>{deleteTodo()}} className="todo-action-button todo-delete-button">
                                    <img src={deleteIcon}/>
                                    <h3>Delete</h3>
                                  </button>
                                  <button onClick={()=>{editTodo()}} className="todo-action-button todo-edit-button">
                                    <img src={editIcon}/>
                                    <h3>Edit</h3>
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })
                    }
                  </div>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
            <Droppable droppableId='inProgress'>
              {(provided,snapshot) => (
                <div
                  className="column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={
                    {
                      transition: "transform 0.3s ease",
                      border: snapshot.isDraggingOver ?"2px dashed white":"none",
                    }
                  }
                >
                  <div className="column-header">
                    <h3>In Progress</h3>
                    <h3>{todos["inProgress"].length}</h3>
                  </div>
                  <div className="todo-cards">
                    {
                      todos["inProgress"].length === 0 && (
                        <p className="no-todos-text">No InProgress Tasks Yet</p>
                      )
                    }
                    {
                      todos["inProgress"].map((task, index) => {
                        return (
                          <Draggable
                            key={task.id}
                            draggableId={task.id.toString()}
                            index={index}
                          >
                            {(provided) => (
                              <div className="todo-card"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <h3 className="todo-heading">{task.title}</h3>
                                <p className="todo-description">{task.description}</p>
                                <div className="todo-actions">
                                  <button className="todo-action-button todo-delete-button">
                                    <img src={deleteIcon}/>
                                    <h3>Delete</h3>
                                  </button>
                                  <button 
                                  className="todo-action-button todo-edit-button"
                                  onClick={()=>{editTodo()}}
                                  >
                                    <img src={editIcon}/>
                                    <h3>Edit</h3>
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })
                    }
                  </div>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
            <Droppable droppableId='completed'>
              {(provided,snapshot) => (
                <div
                  className="column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={
                    {
                      transition: "transform 0.3s ease",
                      border: snapshot.isDraggingOver ?"2px dashed white":"none",
                    }
                  }
                >
                  <div className="column-header">
                    <h3>Completed</h3>
                    <h3>{todos["completed"].length}</h3>
                  </div>
                  <div className="todo-cards">
                    {
                      todos["completed"].length === 0 && (
                        <p className="no-todos-text">No Completed Tasks Yet</p>
                      )
                    }
                    {
                      todos["completed"].map((task, index) => {
                        return (
                          <Draggable
                            key={task.id}
                            draggableId={task.id.toString()}
                            index={index}
                          >
                            {(provided) => (
                              <div className="todo-card"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <h3 className="todo-heading">{task.title}</h3>
                                <p className="todo-description">{task.description}</p>
                                <div className="todo-actions">
                                  <button className="todo-action-button todo-delete-button">
                                    <img src={deleteIcon}/>
                                    <h3>Delete</h3>
                                  </button>
                                  <button className="todo-action-button todo-edit-button">
                                    <img src={editIcon}/>
                                    <h3>Edit</h3>
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })
                    }
                  </div>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        </DragDropContext>

        {/* Add Todo Popup */}
        {
          isPopupOpen &&
          <div className="add-todo-popup-wrapper">
            <div className="add-todo-popup">
              <h2>Add Todo</h2>
              <input
                type="text"
                placeholder='Todo Title...'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              ></input>
              <textarea
                placeholder='Todo Description...'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
              <button className="save-todo-button" onClick={() => addTodo()}>Add Todo</button>
              <button
                className="close-popup-button"
                onClick={() => closePopup()}
              >x</button>
            </div>
          </div>
        }
      </div>
    </div>
  );
}

export default App;