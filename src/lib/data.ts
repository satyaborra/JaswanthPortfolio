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
    company: 'Tech Solutions Inc.',
    role: 'Senior Software Engineer',
    date: 'Jan 2021 - Present',
    location: 'San Francisco, CA',
    description: 'Lead developer on a high-traffic e-commerce platform. Architected and implemented a new microservices-based backend, improving performance by 40%. Mentored junior developers and established best practices for code quality and testing.'
  },
  {
    company: 'Innovate Co.',
    role: 'Software Developer',
    date: 'Jun 2018 - Dec 2020',
    location: 'Austin, TX',
    description: 'Developed and maintained features for a SaaS application using React and Node.js. Collaborated with a cross-functional team to deliver user-centric solutions in an agile environment. Contributed to a 20% reduction in bug reports by improving test coverage.'
  },
];

export const educationData: EducationItem[] = [
  {
    institution: 'University of Technology',
    degree: 'Master of Science in Computer Science',
    date: '2016 - 2018',
    location: 'Cambridge, MA',
    description: 'Specialized in machine learning and data science. Published research on natural language processing techniques. Graduated with honors.'
  },
  {
    institution: 'State University',
    degree: 'Bachelor of Science in Software Engineering',
    date: '2012 - 2016',
    location: 'New York, NY',
    description: 'Dean\'s List for all semesters. President of the coding club, organizing hackathons and workshops.'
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
      ]
    }
];

export const featuredSkills: Skill[] = [
    { name: 'Full-Stack Development', description: 'Building robust and scalable applications from end to end.' },
]

export const projectsData: Project[] = [
  {
    name: 'AI-Powered Project Manager',
    description: 'A web application that uses AI to suggest task priorities and deadlines, helping teams optimize their workflow.',
    tags: ['Web', 'AI'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    image: 'https://picsum.photos/600/400',
    imageHint: 'AI dashboard'
  },
  {
    name: 'Mobile Fitness Tracker',
    description: 'A cross-platform mobile app to track workouts, nutrition, and progress with social sharing features.',
    tags: ['App'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    image: 'https://picsum.photos/600/400?random=1',
    imageHint: 'fitness app'
  },
  {
    name: 'Real-time Analytics Dashboard',
    description: 'A dashboard for visualizing real-time user data and application metrics, built with WebSockets and modern charting libraries.',
    tags: ['Web', 'Data'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    image: 'https://picsum.photos/600/400?random=2',
    imageHint: 'analytics dashboard'
  },
  {
    name: 'E-commerce Recommendation Engine',
    description: 'A microservice providing personalized product recommendations for an e-commerce platform, increasing conversion rates.',
    tags: ['AI', 'Data'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    image: 'https://picsum.photos/600/400?random=3',
    imageHint: 'online shopping'
  }
];

export const awardsData: Award[] = [
  { name: 'Developer of the Year', issuer: 'Tech Solutions Inc.', date: '2022' },
  { name: 'Innovation Excellence Award', issuer: 'Innovate Co.', date: '2020' },
  { name: 'First Place, Global Hackathon', issuer: 'CodeFest', date: '2019' },
];

export const certificationsData: Award[] = [
    { name: 'Certified Kubernetes Application Developer (CKAD)', issuer: 'The Linux Foundation', date: '2023' },
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', date: '2021' },
    { name: 'Professional Scrum Master™ I (PSM I)', issuer: 'Scrum.org', date: '2019' },
]

export const interestsData: Interest[] = [
  { icon: Code, name: 'Open Source', description: 'Contributing to open-source projects that power modern technology.' },
  { icon: Gamepad2, name: 'Gaming', description: 'Exploring immersive worlds and competitive strategy in video games.' },
  { icon: Plane, name: 'Travel', description: 'Discovering new cultures, cuisines, and perspectives around the globe.' },
  { icon: CookingPot, name: 'Cooking', description: 'Experimenting with new recipes and the science of gastronomy.' },
];
