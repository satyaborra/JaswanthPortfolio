import type { ContactInfo, HistoryItem, EducationItem, Project, Award, Interest, Skill, SkillCategory } from './types';
import { Mail, Linkedin, Github, Code, Gamepad2, Plane, CookingPot } from 'lucide-react';

export const aboutData = {
  name: "Jaswanth Satya Borra",
  title: "Professional Full-Stack Developer",
  bio: "Welcome to my digital space! I'm a passionate and results-driven developer with a knack for building elegant, efficient, and scalable web applications. With a strong foundation in both front-end and back-end technologies, I thrive on turning complex problems into beautiful, intuitive digital experiences.",
};

export const contactData: ContactInfo[] = [
  { icon: Mail, label: 'Email', value: 'jaswanthsatya009@gmail.com', href: 'mailto:jaswanthsatya009@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/jaswanth-satya-borra', href: 'https://www.linkedin.com/in/jaswanth-satya-borra-a84a81315?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
  { icon: Github, label: 'GitHub', value: 'github.com/satyaborra', href: 'https://github.com/satyaborra' },
];

export const experienceData: HistoryItem[] = [
  {
    company: 'Infosys Springboard',
    role: 'Virtual Intern – Infosys Springboard 5.0',
    date: '2025',
    location: 'Online',
    description: 'Completed the Infosys Springboard 5.0 online internship program, gaining practical exposure to software development concepts, problem solving, and industry practices. Worked on learning modules related to programming, web technologies, and real-world application development.'
  }
];

export const educationData: EducationItem[] = [
  {
    institution: 'Amrita Vishwa Vidyapeetham',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    date: '2023 - 2027',
    location: 'Chennai, India',
    description: 'Currently pursuing B.Tech in CSE with a CGPA of 8.1. Studying core subjects such as Data Structures, Operating Systems, Database Management Systems, and Web Development.'
  },
  {
    institution: 'Narayana College',
    degree: 'Higher Secondary Education (MPC)',
    date: '2021 - 2023',
    location: 'India',
    description: 'Completed Higher Secondary Education with 95.4%. Specialized in Mathematics, Physics, and Chemistry.'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Backend',
    skills: [
      { name: 'Java', proficiency: 60 },
      { name: 'C++', proficiency: 80 },
      { name: 'Python', proficiency: 75 },
      { name: 'MySQL', proficiency: 75 },
      { name: 'Node.js', proficiency: 60 },
      { name: 'Flask', proficiency: 60 },
    ]
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'HTML', proficiency: 65 },
      { name: 'CSS', proficiency: 65 },
      { name: 'JavaScript', proficiency: 70 },
      { name: 'React.js', proficiency: 70 },
      { name: 'Typescript', proficiency: 70 }
    ]
  }
];

export const featuredSkills: Skill[] = [
  { name: 'Full-Stack Development', description: 'Building robust and scalable applications from end to end.' },
]

export const projectsData: Project[] = [
  {
    name: 'Kisan Rakshak – AI Farming Agent',
    description: 'An AI-powered farming assistant that helps farmers with crop disease detection, market price analysis, and government scheme recommendations. Built using modern AI tools to provide intelligent agricultural guidance.',
    tags: ['AI', 'Web', 'Agriculture'],
    githubUrl: 'https://github.com/satyaborra',
    liveUrl: '#',
    image: '/projects/farmer.jpg',
    imageHint: 'farming ai app'
  },
  {
    name: 'E-Commerce Website',
    description: 'Developed a fully functional e-commerce platform with product listings, shopping cart functionality, and checkout system. Implemented responsive UI and dynamic components using React.',
    tags: ['Web', 'React'],
    githubUrl: 'https://github.com/satyaborra',
    liveUrl: '#',
    image: '/projects/ecommerce.jpg',
    imageHint: 'ecommerce website'
  },
  {
    name: 'Online Learning Platform',
    description: 'Created a web-based learning system with video lectures, quizzes, and progress tracking. Designed an interactive user interface for better learning experience.',
    tags: ['Web', 'Education'],
    githubUrl: 'https://github.com/satyaborra',
    liveUrl: '#',
    image: '/projects/learning.jpg',
    imageHint: 'online learning platform'
  },
  {
    name: 'FindMovies',
    description: 'A movie search and recommendation platform using a Movie API. Users can browse, search, and view movie details dynamically.',
    tags: ['Web', 'API'],
    githubUrl: 'https://github.com/satyaborra',
    liveUrl: '#',
    image: '/projects/findmovies.png',
    imageHint: 'movie search app'
  },
  {
    name: 'Spotify Clone',
    description: 'A music streaming web application with playback controls, playlists, and responsive UI. Implemented play, pause, and song navigation using JavaScript.',
    tags: ['Web', 'Music'],
    githubUrl: 'https://github.com/satyaborra',
    liveUrl: '#',
    image: '/projects/spotify.png',
    imageHint: 'music player app'
  }
];

export const awardsData: Award[] = [
  {
    name: 'Finalist – Google Agentic AI Day Hackathon',
    issuer: 'Google',
    date: '2025'
  }
];

export const certificationsData: Award[] = [
  {
    name: 'Infosys Springboard 5.0 Virtual Internship',
    issuer: 'Infosys Springboard',
    date: '2025'
  }
];

export const interestsData: Interest[] = [
  {
    icon: Code,
    name: 'Web Development',
    description: 'Building modern web applications using React, JavaScript, and full-stack technologies.'
  },
  {
    icon: Gamepad2,
    name: 'Problem Solving',
    description: 'Practicing data structures and algorithms through coding challenges.'
  },
  {
    icon: Plane,
    name: 'Technology Exploration',
    description: 'Exploring AI, agentic systems, and emerging technologies in software development.'
  },
  {
    icon: CookingPot,
    name: 'Learning New Tools',
    description: 'Continuously learning new frameworks, development tools, and modern programming practices.'
  }
];