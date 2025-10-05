import React from 'react';
import Navbar from '../components/Navbar';

const Home = () => {
    return (
        <div>
            <Navbar />
            <header>
                <h1>Welcome to the Minecraft World!</h1>
                <p>Explore, build, and survive in a blocky universe.</p>
            </header>
            <section>
                <h2>Features</h2>
                <ul>
                    <li>Multiplayer Mode</li>
                    <li>Creative and Survival Modes</li>
                    <li>Customizable Characters</li>
                    <li>Endless Exploration</li>
                </ul>
            </section>
            <section>
                <h2>Latest Updates</h2>
                <p>Check out the latest updates and features added to the game!</p>
            </section>
        </div>
    );
};

export default Home;