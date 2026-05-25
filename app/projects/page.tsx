"use client";
import React, { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import SquidKid from '@/components/SquidKid';
import Tank from '@/components/Tank';
import styles from './projects.module.css';

type SidebarOptions = 'upcoming' | 'guides' | 'squiddo' | null;

export default function ProjectsPage() {
    const [activeSidebar, setActiveSidebar] = useState<SidebarOptions>(null);

    function toggle(name: SidebarOptions): void {
        setActiveSidebar(activeSidebar === name ? null : name);
    }

    return (
        <>
            <h1>this is the projects page</h1>

            {/* Overlay */}
            {activeSidebar && (
                <div 
                    className={styles['overlay visible']} 
                    onClick={() => setActiveSidebar(null)}
                    aria-hidden="true"
                ></div>
            )}

            {/* Upcoming Sidebar */}
            <aside className={`${styles['sidebar']} ${styles['upcoming']} ${activeSidebar === 'upcoming' ? styles['open'] : ''}`}>
                <button className={styles['sidebar-toggle']} onClick={() => toggle('upcoming')}>
                    <h2>Upcoming</h2>
                </button>
                <div className={styles['sidebar-content']}>
                    <div style={{ padding: '1vw 2vw' }}>
                        <h2>Upcoming</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas non neque ante. Morbi tristique, ex a eleifend elementum, lectus libero dictum arcu, eget molestie est sem a neque. Ut tempor convallis congue. Etiam eget fermentum libero, varius sagittis ex. Maecenas quis nunc quam. Phasellus pharetra ultrices ex, in malesuada est sollicitudin quis. Duis sodales quam vehicula quam gravida, vitae volutpat ex vestibulum. Vestibulum at odio lorem. Interdum et malesuada fames ac ante ipsum primis in faucibus. Phasellus a arcu sit amet orci viverra molestie et quis enim. Duis ac ultrices ex, sit amet pellentesque ipsum. Mauris sagittis est lorem, vel pretium metus faucibus id. Etiam nec maximus nibh, vel dapibus ipsum. Quisque et facilisis purus.  Suspendisse luctus vel quam eu malesuada. Aenean tincidunt, nibh id porta placerat, nulla erat dictum ipsum, sed varius sapien nibh sed sapien. Quisque ligula velit, lobortis id luctus at, scelerisque vitae eros. Curabitur dignissim ultricies tortor, id sodales eros interdum et. Nunc lobortis et quam id vulputate. Vestibulum rutrum euismod massa, in porta quam lobortis ac. Vivamus ultricies velit nisl, et eleifend risus auctor a. Mauris sit amet maximus sem.  Vestibulum varius, tortor eu elementum aliquam, felis ante auctor nisi, eget ullamcorper nisi justo at justo. Duis egestas scelerisque elit quis faucibus. Donec sit amet nunc nibh. Sed ornare quam sed finibus maximus. Fusce facilisis at augue sagittis tempus. Suspendisse id magna pretium, rhoncus urna id, pellentesque est. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed porttitor, lorem sit amet tincidunt semper, eros lectus mollis dolor, vitae laoreet magna justo nec neque. Ut elementum augue quam.  Donec pharetra suscipit tincidunt. Cras sodales enim at suscipit sodales. Nullam sit amet elit ut eros malesuada porttitor. Nullam nulla augue, efficitur sed suscipit vitae, tristique eget dolor. Mauris tincidunt sodales purus sed interdum. Pellentesque eget commodo ipsum, eget ultricies dui. Morbi sagittis risus et urna egestas vestibulum. Praesent luctus quis leo at rutrum. Maecenas placerat ac erat eu eleifend. Proin a ligula in tortor pulvinar faucibus in eget magna. Sed eu ex et urna posuere vulputate. Nulla eleifend nulla non felis sollicitudin laoreet. Quisque facilisis lacinia suscipit. Mauris varius lectus nec nisi efficitur, sit amet sollicitudin augue ullamcorper. Ut eget convallis nisi, in luctus nulla. Etiam sapien mauris, mattis non diam sit amet, iaculis condimentum ipsum.  Integer vestibulum magna eu ipsum efficitur egestas. Suspendisse vitae purus lacus. In tincidunt scelerisque dolor non semper. Nam egestas, mauris eu vehicula tempus, leo ligula ullamcorper risus, id porttitor est massa quis urna. Integer blandit pharetra nisi. Etiam nulla ligula, tempus a ultricies vitae, vestibulum non lectus. Vivamus consectetur dictum diam at luctus. Aenean elit elit, fermentum eu augue non, accumsan fringilla ipsum. Nam fringilla lacus sem, at malesuada magna fermentum sit amet. Nam placerat a magna nec tincidunt. </p>
                    </div>
                </div>
            </aside>

            {/* Guides Sidebar */}
            <aside className={`${styles['sidebar']} ${styles['guides']} ${activeSidebar === 'guides' ? styles['open'] : ''}`}>
                <button className={styles['sidebar-toggle']} onClick={() => toggle('guides')}>
                    <h2>Guides</h2>
                </button>
                <div className={styles['sidebar-content']}>
                    <div style={{ padding: '1vw 2vw' }}>
                        <h2>Guides</h2>
                    </div>
                </div>
            </aside>

            {/* Squiddo Drawer */}
            <aside className={`${styles['squiddo-drawer']} ${activeSidebar === 'squiddo' ? styles['open'] : ''}`}>
                {activeSidebar === 'squiddo' && (
                    <div 
                        className={styles['overlay visible']} 
                        onClick={() => setActiveSidebar(null)}
                        aria-hidden="true"
                    ></div>
                )}
                <button className={styles['squiddo-toggle-side']} onClick={() => toggle('squiddo')}>
                    <SquidKid />
                </button>
                <div className={styles['squiddo-wrapper']}>
                    <div className={styles['squiddo-header']}>
                        <h1>squiddo has appeared</h1>
                        <button className={styles['squiddo-toggle-interior']} onClick={() => toggle('squiddo')}>
                            exit squiddo page
                        </button>
                    </div>
                    <div className={styles['tank-container']}>
                        <Tank />
                    </div>
                    <p>hello</p>
                </div>
            </aside>

            {/* Project Grid */}
            <div className={styles['project-grid']}>
                <ProjectCard src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Felis_catus-cat_on_snow.jpg/250px-Felis_catus-cat_on_snow.jpg" title="title of project goes here yay" description="project description project description project description project description"/>
                <ProjectCard src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Felis_catus-cat_on_snow.jpg/250px-Felis_catus-cat_on_snow.jpg" title="title of project goes here yay" description="project description project description project description project description"/>
                <ProjectCard src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Felis_catus-cat_on_snow.jpg/250px-Felis_catus-cat_on_snow.jpg" title="title of project goes here yay" description="project description project description project description project description"/>
                <ProjectCard src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Felis_catus-cat_on_snow.jpg/250px-Felis_catus-cat_on_snow.jpg" title="title of project goes here yay" description="project description project description project description project description"/>
            </div>
        </>
    );
}
