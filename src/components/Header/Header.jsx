import React from 'react';
import { useState, useEffect } from 'react'
import TaskFormPanel from '../TaskFormPanel/TaskFormPanel';
import './Header.css';

const Header = ({addNewTask}) => {

    const [showTaskAddPanel, setShowTaskAddPanel] = useState(false);



    return (
        <>
        <header className='header'> 
            <div className='header-container'>
                <ul className='status-filters'>
                    <li className='status-filter status-filter--active'>Канбан доска</li>
                    <li className='status-filter' onClick={() => setShowTaskAddPanel(true)}>Добавить задание +</li>
                </ul>
            </div>
        </header>
        {showTaskAddPanel && (
            <TaskFormPanel 
                onClose={() => setShowTaskAddPanel(false)}
                addNewTask={addNewTask}
            />
        )}
        </>
    )
}

export default Header;