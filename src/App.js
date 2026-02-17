import React, { useEffect } from 'react';
import {useState} from 'react';
import './App.css';
import Header from './components/Header/Header';
import Main from './components/Main/Main';


function App() {

    // Генерация ID
    const usedIds = [];
    function generateID() {
        let id;
          do {
              id = Math.floor(Math.random() * 1000) + 1;
          } while (usedIds.includes(id));
        usedIds.push(id);
        return id;
    }

    // получаем задачи из localStorage
    const [tasks, setTasks] = useState(() => {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    });

    // Сохраняем задачи в localStorage
    useEffect (() => {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addNewTask = (newTask) => {
        setTasks([...tasks, {...newTask, id: generateID() }]);
    };

    const deleteTask = (id) => {
      setTasks(tasks.filter(task => task.id !== id));
    };

    const swapStatusTask = (id, newStatus) => {
      setTasks(tasks.map (task => task.id === id 
        ? {...task, status: newStatus} 
        : task));
    } 

  return (
  <>
    <Header 
        addNewTask={addNewTask}
    />
    <Main 
      tasks={tasks}
      deleteTask={deleteTask}
      swapStatusTask={swapStatusTask}
    />
    
  </>
  );
}

export default App;