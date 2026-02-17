import React from 'react';
import { useState } from 'react';
import './TaskFormPanel.css';

const TaskFormPanel = ({onClose, addNewTask}) => {

    // переменные для хранения данных
    const [title, setTitle] = useState(''); // название задачи
    const [description, setDescription] = useState(''); // описание задачи
    const [status, setStatus] = useState('plan'); // статус задачи
    const [deadline, setDeadline] = useState(''); // дедлайн задачи
    const [important, setImportant] = useState(false); // важность задачи

    const handleSubmit = () => {
        const newTask = {
            title,
            description,
            status,
            deadline,
            priority: important ? 'high' : 'normal',
        };
        addNewTask(newTask); //Передаем в main
        onClose(); //Закрываем форму

        //очищаем поля формы
        setTitle(''); 
        setDescription('');
        setStatus('plan');
        setDeadline('');
        setImportant(false);
    }

    

    return (
        <>
            <aside className='tasksAdd-container'>
                <h2>Форма добавления задачи</h2>
                <i className="fa-solid fa-xmark close-icon" onClick={onClose}></i>
                <div className='tasks-paremeters-container'>
                    <div className='task-container task__title'>
                        <label className='task-lable'>Введите название задачи</label>
                        <input 
                            type="text" 
                            placeholder='Проверить расписание' 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className='task-container task__description'>
                        <label className='task-lable'>Опишите задачу подробно</label>
                        <textarea
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder='Проверить расписани занятий на сегодняшний день, чтобы ничего не пропустить'                       
                        />
                    </div>
                <div className='sub-paremeters-container'>
                <div className='sub-group'>
                    <label>Важная задача</label>
                    <input type="checkbox" 
                        checked={important}
                        onChange={(e) => setImportant(e.target.checked)}
                    />
                </div>
                <div className='sub-group'>
                    <label>Дедлайн</label>
                    <input type="date" 
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                    />
                </div>
                <div className='sub-group'>
                    <label className='task-lable'>Выберите статус задачи</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className='task-status-in-panel'
                >
                    <option value="plan">Запланировано</option>
                    <option value="waiting">Ожидает взятия в работу</option>
                    <option value="working">В работе</option>
                    <option value="end">Завершено</option>
                 </select> 

                </div>
                </div>

                </div>
               
                <div className='tasks-container-btn'>
                    <button onClick={handleSubmit}>Поставить задачу</button>
                </div>
            </aside>
        </>
    )

}

export default TaskFormPanel;