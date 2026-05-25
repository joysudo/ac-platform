"use client";
import React, { useState, useEffect, useRef } from 'react';
import SquidKid from './SquidKid';
import styles from './Tank.module.css';
// import './Tank.css';

interface Badge {
    name: string;
    description: string;
    unlocked: boolean;
    img: string;
    alt: string;
}

export default function Tank() {
    // Constant / Static values matching your placeholders
    const squiddo_name: string = "[Squiddo name]";
    const message: string = "i am a squid this is my message i am a squid doing squid things yay i love being a squid";
    const emotion: string = "emotion";
    const zone: string = "Twilight";
    const timer: `${number}:${number}` = "25:00";

    const badges: Badge[] = [
        { 
            name: "Badge 1",
            description: "Complete your first pomodoro",
            unlocked: false,
            img: "https://www.harmonyanimalhospital.net/wp-content/uploads/2018/08/senior-cat-stage.png", 
            alt: ""
        }, { 
            name: "Badge 2",
            description: "Track five coding hours",
            unlocked: false,
            img: "https://www.harmonyanimalhospital.net/wp-content/uploads/2018/08/senior-cat-stage.png", 
            alt: ""
        }, { 
            name: "Badge 3",
            description: "Track your first hour of art",
            unlocked: false,
            img: "https://www.harmonyanimalhospital.net/wp-content/uploads/2018/08/senior-cat-stage.png", 
            alt: ""
        }, { 
            name: "Badge 4",
            description: "Ship your first project",
            unlocked: false,
            img: "https://www.harmonyanimalhospital.net/wp-content/uploads/2018/08/senior-cat-stage.png", 
            alt: ""
        }, { 
            name: "Badge 5",
            description: "Post your first blot",
            unlocked: false,
            img: "https://www.harmonyanimalhospital.net/wp-content/uploads/2018/08/senior-cat-stage.png", 
            alt: ""
        }
    ];

    // Reactive State variables
    const [tasks, setTasks] = useState<string[]>(["task 1", "task 2", "task 3"]);
    const [tasksLoaded, setTasksLoaded] = useState<boolean>(false);

    // Svelte's first $effect: Run once on mount to pull from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("tasks");
        if (saved) { 
            setTasks(JSON.parse(saved)); 
        }
        setTasksLoaded(true);
    }, []);

    // Svelte's second $effect: Sync back to localStorage whenever tasks change
    useEffect(() => {
        if (tasksLoaded) { 
            localStorage.setItem("tasks", JSON.stringify(tasks)); 
        }
    }, [tasks, tasksLoaded]);

    // Handle task splice matching Svelte's array deletion behavior safely in React
    function deleteTask(indexToDelete: number) {
        setTasks(tasks.filter((_, i) => i !== indexToDelete));
    }

    return (
        <div>
            <div className={styles['tank-wrapper']}> 
                <div className={styles['tank']}>
                        <div className={styles['tank-back']}></div>
                        <div className={styles['yellow']}></div>
                        <div className={styles['yellow-bottom']}></div>
                        <div className={styles['tank-grid']}>
                            <h1 className={styles['mood']}>{squiddo_name} is feeling... <i>{emotion}</i>.</h1>
                            
                            <div className={styles['pomodoro']}>
                                <h4>Pomodoro</h4>
                                <h3>{timer}</h3>
                                <div className={styles['buttons']}>
                                    <button>▷</button>
                                    <button>↻</button>
                                </div>
                            </div>

                            <div className={styles['tasks']}>
                                <h4>Tasks</h4>
                                {tasks.map((task, i) => (
                                    <button key={i} onClick={() => deleteTask(i)}>
                                        {task}
                                    </button>
                                ))}
                            </div>

                            <div className={styles['zone']}>
                                <h3>{zone}<br/><u><i>Zone</i></u></h3>
                            </div>

                            <div className={styles['badges']}>
                                <h4>Badges</h4>
                                {badges.map((badge, i) => (
                                    <button key={i} className={badge.unlocked ? styles['unlocked'] : styles['locked']}>
                                        <div className={styles['badge-wrapper']}>
                                            <img src={badge.img} alt={badge.alt}/>
                                            <div>
                                                <p className={styles['badge-title']}>{badge.name}</p>
                                                <p className={styles['badge-description']}>{badge.description}</p>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <button className={`${styles['edit']} ${styles['friend-settings']}`}>Edit friends</button>
                            <button className={`${styles['edit']} ${styles['squiddo-settings']}`}>Edit squiddo</button>
                            
                            <div className={styles['squiddo']}>
                                <div className={styles['squiddo-wrapper']}>
                                    <SquidKid/>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    );
}

