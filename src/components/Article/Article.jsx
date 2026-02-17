import React, { useCallback } from 'react'
import { useState, useEffect } from 'react'
import './Article.css'

const Article = ({task, deleteTask, swapStatusTask}) => {

    const priorityIcon = {
        high: <span className='priority hugh'>⚠️ Задача с высокой важностью</span>,
        normal: <span className="priority normal">ℹ️ Обычная</span>,
    };

    const formattedDeadLine = task.deadline
        ? new Date(task.deadline).toLocaleDateString('ru-RU')
        : 'Дата не указана';

    return (
        <article className='task'>
            <span>{priorityIcon[task.priority]}</span>
            <h3 className='task-title'>{task.title}</h3>
            <p className='task-description'>{task.description}</p>
            
            <div className='bottom-panel-art'>
                <span>
                    <select
                        className='task-status'
                        value={task.status}
                        onChange={(e) => swapStatusTask(task.id, e.target.value)}
                    >
                        <option value="plan">📅 Запланировано</option>
                        <option value="waiting">⏳ Ожидает</option>
                        <option value="working">🔧 В работе</option>
                        <option value="end">✅ Завершено</option>
                    </select>
                </span>
                <span>{formattedDeadLine}</span>
            </div>
            <button className='task-delete' onClick={() => deleteTask(task.id)}>Удалить задачу</button>
        </article>
    )
};

export default Article;
