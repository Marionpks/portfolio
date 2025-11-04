// Portfolio Content Data
const content = {
    about: `
    <h2>About Me</h2>
    <p>
                I am a Computer Science Engineering graduate with a CGPA of 8.8 and an Honours in Machine Learning.
                I am deeply interested in artificial intelligence, data-driven decision making, and modern software
                engineering practices. I enjoy exploring how technology can be used to solve real-world problems
                in simple, scalable, and impactful ways.

            </p>

            <p>
                Throughout my academic journey, I have worked on multiple technical projects involving machine learning,
                deep learning and web development. These projects helped me strengthen my problem-solving abilities,
                logical thinking, and practical implementation skills.

            </p>

            <p>
                Apart from academics, I actively participate in tech communities and student organizations. I have taken up
                leadership and volunteering roles in clubs like IEEE, IEDC, and TinkerHub, which helped me improve
                teamwork, communication, event management, and organizational skills.

            </p>

            <p>
                I am always eager to learn, build meaningful projects, and collaborate with people who are passionate
                about technology and innovation. My goal is to work in software development, machine learning,
                or data-oriented roles where I can continue to grow and contribute to impactful solutions.
            </p>
            `,
   education: `
    <h2>Education</h2>

    <div class="edu-block">
        <h3>Bachelor of Technology (Computer Science)</h3>
        <p><strong>College of Engineering, Kidangoor</strong> (2021 – 2025)</p>
        <p>CGPA: <strong>8.8</strong> | Honours in Machine Learning</p>
    </div>
    <hr>

    <div class="edu-block">
        <h3>Class 12 (AISSCE)</h3>
        <p><strong>Don Bosco Central School, Puthuppally</strong> (2019 – 2021)</p>
        <p>Percentage: <strong>95.4%</strong></p>
    </div>
    <hr>

    <div class="edu-block">
        <h3>Class 10 (AISSE)</h3>
        <p><strong>Don Bosco Central School, Puthuppally</strong> (2019)</p>
        <p>Percentage: <strong>96.6%</strong></p>
    </div>
`,

    skills: `
        <h2>Skills</h2>
        <ul>
            <li>Programming Languages: C, Java, Python</li>
            <li>Tools & Technologies: HTML, CSS, JavaScript, SQL, PL/SQL, PHP, MS Office</li>
            <li>Industrial Knowledge: Machine Learning, Artificial Intelligence, Data Structures & Algorithms, Cybersecurity, Web Programming</li>
            <li>Languages: English, Malayalam, Hindi</li>
            <li>Interpersonal Skills: Communication, Problem Solving, Leadership, Teamwork, Event Management</li>
        </ul>`,
   projects: `
    <h2>Projects</h2>
    
    <div class="project-card">
        <h3>Wildfire and Smoke Detection System</h3>
        <p>Developed a real-time wildfire and smoke detection system with FastAI and CNN, integrated with Django for automated alerts to enhance disaster response and public safety.</p>
    </div>

    <div class="project-card">
        <h3>Alzheimer’s Disease Detector (Honours Project)</h3>
        <p>Built a CNN-based system with a Django interface to detect Alzheimer's disease from MRI scans, aiding in early and accurate diagnosis.</p>
    </div>

    <div class="project-card">
        <h3>Twitter Bot Detection System</h3>
        <p>Designed an ML and DL-based model to detect Twitter bots by analysing user behaviour, tweet content, and account metadata, comparing algorithms to improve security and credibility.</p>
    </div>

    <div class="project-card">
        <h3>Houseboat Management System</h3>
        <p>Developed a web-based system using Java and MySQL for efficient reservations, user management, and real-time communication between admins, boat owners, and customers.</p>
    </div>

    <div class="project-card">
        <h3>E-Library: Library Management System</h3>
        <p>Created a PHP-MySQL web application with user and admin login, book issuance tracking, and streamlined library operations.</p>
    </div>
`,

    certifications: `
        <h2>Certifications</h2>
        <ul>
            <li>NPTEL - Introduction to Machine Learning, Deep Learning</li>
            <li>Coursera - Google Cybersecurity, Data Analytics, UX Design, AI Essentials</li>
            <li>Hackerrank - SQL (Basic, Intermediate, Advanced)</li>
            <li>Accenture - Data Analytics and Visualization Job Simulation</li>
            <li>Freecodecamp - Responsive Web Design</li>
        </ul>`,
    volunteering: `
        <h2>Volunteering Experience</h2>
        <ul>
            <li><strong>IEEE SB College of Engineering, Kidangoor (2021-Present):</strong> WIE Chairperson (Jun 2024-Present), Secretary (Aug 2023-Jun 2024), Volunteer (Dec 2021-Aug 2023)</li>
            <li><strong>IEDC (2021-Present):</strong> Active Member</li>
            <li><strong>TinkerHub (2021-Present):</strong> Active Member</li>
            <li><strong>CEK Lumiere 2025:</strong> Technical Event Head - Web Development</li>
            <li><strong>CEK Lumiere 2023:</strong> Cultural Event Volunteer</li>
            <li><strong>Meenhacks V2:</strong> Hackathon Content Lead</li>
        </ul>`
};

// Function to Load Section Content
function loadContent(section) {
    const container = document.querySelector('.content');

    // Fade out existing content
    container.classList.add('fade-out');

    setTimeout(() => {
        // Load new content
        container.innerHTML = content[section] || '<h2>Section not found</h2>';
        container.classList.remove('fade-out');
        container.classList.add('fade-in');

        // Remove fade-in after animation
        setTimeout(() => container.classList.remove('fade-in'), 300);

        // Highlight active nav link
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
        document.querySelector(`nav a[href="#${section}"]`)?.classList.add('active');
    }, 250);
}

// Set default section on first load
window.addEventListener('DOMContentLoaded', () => {
    loadContent('about');
});

// Attach click listeners to navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const section = e.target.getAttribute('href').substring(1);
        loadContent(section);
    });
});

/* Optional: Dark Mode Toggle */
const footer = document.querySelector('footer');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙 Dark Mode';
toggleBtn.classList.add('dark-toggle');
footer.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleBtn.textContent = document.body.classList.contains('dark')
        ? '☀️ Light Mode'
        : '🌙 Dark Mode';
});
