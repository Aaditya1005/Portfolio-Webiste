// SKILLS
const skills = [
  'Python', 'Machine Learning', 'scikit-learn',
  'Pandas', 'NumPy', 'Matplotlib',
  'REST APIs', 'Streamlit', 'HTML & CSS',
  'JavaScript', 'Git', 'SQL',
];

const skillsGrid = document.getElementById('skills-grid');
skills.forEach(skill => {
  skillsGrid.innerHTML += `<span class="skill-tag">${skill}</span>`;
});

// PROJECTS
const projects = [
  {
    title: "🌤️ Weather Application",
    desc: "Fetches real-time weather data using the OpenWeatherMap API. Displays temperature, humidity, wind speed and conditions for any city with a Streamlit UI.",
    tags: ["Python", "API", "Streamlit"],
    link: "https://github.com/Aaditya1005/Weather-Application"
  },
  {
    title: "🚦 Traffic Prediction System",
    desc: "Predicts city traffic congestion levels based on time, location and historical data using scikit-learn regression with a Streamlit dashboard.",
    tags: ["Python", "ML", "scikit-learn", "Streamlit"],
    link: "https://github.com/Aaditya1005/Traffic-Prediction-System"
  },
  {
    title: "✅ Smart Task Manager",
    desc: "Task manager with category filtering, priority badges, progress tracking and dark/light mode. Data persists via localStorage.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    link: "https://github.com/Aaditya1005/Smart-Task-Manger-Web-Application"
  },
  {
    title: "💰 Expense Tracker",
    desc: "Personal finance app to track income and expenses by category with real-time balance updates and localStorage persistence.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    link: "https://github.com/Aaditya1005/Expense-Tracker"
  },
];

const projectGrid = document.getElementById('project-grid');
projects.forEach(p => {
  const tagHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
  projectGrid.innerHTML += `
    <div class="project-card">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${tagHTML}</div>
      <a href="${p.link}">View Project →</a>
    </div>`;
});

// NAVBAR SHADOW ON SCROLL
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 50 ? '0 4px 20px rgba(0,0,0,0.3)' : 'none';
});