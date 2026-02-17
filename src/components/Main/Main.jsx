import React, { useCallback } from 'react'
import { useState, useEffect } from 'react'
import './Main.css'
import Article from '../Article/Article'

const Main = ({tasks, deleteTask, swapStatusTask}) => {

    return (
        <>
        <main className='main-content-container'>
            <div className='canban-tasks-container'>
                <div className='tasks plan'>
                    <h2 className='tasks-title'>Запаланировано</h2>
                    {tasks
                    .filter (task => task.status === 'plan') 
                    .map(task => (
                        <Article 
                        key={task.id} 
                        task={task} 
                        deleteTask={deleteTask} 
                        swapStatusTask={swapStatusTask}/>
                    ))}
                </div>
                <div className='tasks waiting'>
                    <h2 className='tasks-title'>Ожидает взятия в работу</h2>
                    {tasks
                    .filter (task => task.status === 'waiting') 
                    .map(task => (
                        
                        <Article 
                        key={task.id} 
                        task={task} 
                        deleteTask={deleteTask} 
                        swapStatusTask={swapStatusTask}/>
                    ))}
                </div>
                <div className='tasks working'>
                    <h2 className='tasks-title'>В работе</h2>
                     {tasks
                    .filter (task => task.status === 'working') 
                    .map(task => (
                        <Article 
                        key={task.id} 
                        task={task} 
                        deleteTask={deleteTask} 
                        swapStatusTask={swapStatusTask}/>
                    ))}
                </div>
                <div className='tasks end'>
                    <h2 className='tasks-title'>Завершено</h2>
                     {tasks
                    .filter (task => task.status === 'end') 
                    .map(task => (
                        <Article 
                        key={task.id} 
                        task={task} 
                        deleteTask={deleteTask} 
                        swapStatusTask={swapStatusTask}/>
                    ))}
                </div>
            </div>
        </main>
        
        </>
    )
}

export default Main;