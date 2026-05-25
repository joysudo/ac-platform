import React from 'react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    src: string;
    title: string;
    description: string;
    // status?: string; // add status prop here for color later
}

export default function ProjectCard({ src, title, description }: ProjectCardProps) {
    return (
        <div className={styles['project-card']}>
            <img src={src} alt="" />
            <div className={styles.text}>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </div>
    );
}