import React, { useState } from 'react';
import './App.css';

const Header = () => (
    <header className="header">
        <h1>Marion Punnen Kurien</h1>
        <p>Kottayam, Kerala | <a href="mailto:marionpunnen2004@gmail.com">marionpunnen2004@gmail.com</a> | +91 8921827010</p>
        <p>
            <a href="https://github.com/Marionpks" target="_blank" rel="noopener noreferrer">GitHub</a> | 
            <a href="https://www.linkedin.com/in/marion-punnen-kurien/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
    </header>
);

const Navigation = ({ sections, activeSection, setActiveSection }) => (
    <nav className="nav">
        {Object.keys(sections).map((key) => (
            <button 
                key={key} 
                className={`nav-button ${activeSection === key ? 'active' : ''}`}
                onClick={() => setActiveSection(key)}
            >
                {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
        ))}
    </nav>
);

const Footer = () => (
    <footer className="footer">
        <p>&copy; 2025 Marion Punnen Kurien. All rights reserved.</p>
    </footer>
);

const App = () => {
    const sections = {
        education: (
            <section>
                <h2>Education</h2>
                <ul>
                    <li>Bachelor of Technology, Computer Science, College of Engineering, Kidangoor (2021-2025) - CGPA: 8.64</li>
                    <li>Class 12 (AISSCE), Don Bosco Central School, Puthuppally (2019-2021) - Grade: 95.4%</li>
                    <li>Class 10 (AISSE), Don Bosco Central School, Puthuppally (2019) - Grade: 96.6%</li>
                </ul>
            </section>
        ),
        skills: (
            <section>
                <h2>Skills</h2>
                <ul>
                    <li>Programming Languages: C, Java, Python</li>
                    <li>Tools & Technologies: HTML, CSS, JavaScript, SQL, PL/SQL, PHP, MS Office</li>
                    <li>Industrial Knowledge: Machine Learning, AI, Data Structures & Algorithms, Cybersecurity, Web Programming</li>
                    <li>Languages: English, Malayalam, Hindi</li>
                    <li>Interpersonal Skills: Communication, Problem Solving, Leadership, Teamwork, Event Management</li>
                </ul>
            </section>
        ),
        projects: (
            <section>
                <h2>Projects</h2>
                <ul>
                    <li><strong>Houseboat Management System:</strong> Developed a web-based system using Java and MySQL for managing reservations, user roles, and communication between admins, boat owners, and customers.</li>
                    <li><strong>Twitter Bot Detection:</strong> Ongoing project using machine learning and deep learning models to differentiate genuine users from bots on Twitter.</li>
                    <li><strong>Wildfire and Smoke Detection:</strong> Ongoing project where I focus on developing a system using Convolutional Neural Networks (CNN) to identify wildfires and smoke from image data.</li>
                    <li><strong>Predicting Alzheimer’s Disease:</strong> A project utilizing Brain MRI scans and deep learning to predict Alzheimer’s disease with high accuracy.</li>
                </ul>
            </section>
        ),
        certifications: (
            <section>
                <h2>Certifications</h2>
                <ul>
                    <li>NPTEL - Introduction to Machine Learning, Deep Learning</li>
                    <li>Coursera - Google Cybersecurity, Data Analytics, UX Design, AI Essentials</li>
                    <li>Hackerrank - SQL (Basic, Intermediate, Advanced)</li>
                    <li>Accenture - Data Analytics and Visualization Job Simulation</li>
                    <li>Freecodecamp - Responsive Web Design</li>
                </ul>
            </section>
        ),
        volunteering: (
            <section>
                <h2>Volunteering Experience</h2>
                <ul>
                    <li><strong>IEEE SB College of Engineering, Kidangoor (2021-Present):</strong> WIE Chairperson (Jun 2024-Present), Secretary (Aug 2023-Jun 2024), Volunteer (Dec 2021-Aug 2023)</li>
                    <li><strong>IEDC (2021-Present):</strong> Active Member</li>
                    <li><strong>TinkerHub (2021-Present):</strong> Active Member</li>
                    <li><strong>CEK Lumiere 2023:</strong> Cultural Event Volunteer</li>
                    <li><strong>Meenhacks V2:</strong> Hackathon Content Lead</li>
                </ul>
            </section>
        )
    };

    const [activeSection, setActiveSection] = useState('education');

    return (
        <div className="App">
            <Header />
            <Navigation sections={sections} activeSection={activeSection} setActiveSection={setActiveSection} />
            <main className="content">
                {sections[activeSection]}
            </main>
            <Footer />
        </div>
    );
};

export default App;
