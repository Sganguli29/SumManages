// Mock data for TimeSutra

export const mockTasks = [
  {
    id: '1',
    title: 'DBMS Assignment',
    time: '10:00',
    duration: 90,
    priority: 'urgent',
    category: 'study',
    energyLevel: 'high',
    deadline: '2026-05-01T23:59',
    completed: false,
    subtasks: ['ER Diagrams', 'Normalization notes', 'SQL queries'],
    description: 'Complete chapter 5 assignment on normalization and SQL',
  },
  {
    id: '2',
    title: 'College Classes',
    time: '09:00',
    duration: 420,
    priority: 'high',
    category: 'college',
    energyLevel: 'medium',
    deadline: null,
    completed: true,
    subtasks: ['Attend DSA lecture', 'OS practical'],
    description: 'Regular college from 9 AM to 4 PM',
  },
  {
    id: '3',
    title: 'OS Revision',
    time: '17:00',
    duration: 60,
    priority: 'high',
    category: 'study',
    energyLevel: 'medium',
    deadline: '2026-05-02T23:59',
    completed: false,
    subtasks: ['Process scheduling', 'Memory management', 'File systems'],
    description: 'Revise Operating Systems chapter 3 and 4',
  },
  {
    id: '4',
    title: 'Gym Session',
    time: '18:00',
    duration: 60,
    priority: 'medium',
    category: 'fitness',
    energyLevel: 'high',
    deadline: null,
    completed: false,
    subtasks: ['Warm up', 'Chest day', 'Cool down stretch'],
    description: 'Chest and triceps workout',
  },
  {
    id: '5',
    title: 'ML Project - Data Preprocessing',
    time: '20:00',
    duration: 120,
    priority: 'high',
    category: 'project',
    energyLevel: 'high',
    deadline: '2026-05-05T23:59',
    completed: false,
    subtasks: ['Clean dataset', 'Feature engineering', 'Train/test split'],
    description: 'Work on the Machine Learning mini project',
  },
  {
    id: '6',
    title: 'Dinner Break',
    time: '19:00',
    duration: 45,
    priority: 'low',
    category: 'break',
    energyLevel: 'low',
    deadline: null,
    completed: false,
    subtasks: [],
    description: 'Dinner and relaxation',
  },
  {
    id: '7',
    title: 'Exam Prep - DSA',
    time: '22:00',
    duration: 90,
    priority: 'urgent',
    category: 'exam',
    energyLevel: 'medium',
    deadline: '2026-05-03T09:00',
    completed: false,
    subtasks: ['Trees & Graphs', 'Dynamic programming', 'Practice problems'],
    description: 'Prepare for DSA end-semester exam',
  },
];

export const mockWeeklyData = [
  { day: 'Mon', hours: 6.5, completed: 8, missed: 1 },
  { day: 'Tue', hours: 7.2, completed: 10, missed: 0 },
  { day: 'Wed', hours: 5.8, completed: 7, missed: 2 },
  { day: 'Thu', hours: 8.1, completed: 12, missed: 0 },
  { day: 'Fri', hours: 6.9, completed: 9, missed: 1 },
  { day: 'Sat', hours: 4.2, completed: 5, missed: 3 },
  { day: 'Sun', hours: 7.5, completed: 11, missed: 0 },
];

export const mockCategoryData = [
  { name: 'Study', value: 35, color: '#a78bfa' },
  { name: 'College', value: 25, color: '#60a5fa' },
  { name: 'Project', value: 20, color: '#fb923c' },
  { name: 'Fitness', value: 10, color: '#4ade80' },
  { name: 'Personal', value: 7, color: '#f472b6' },
  { name: 'Break', value: 3, color: '#94a3b8' },
];

export const mockTimetable = [
  { day: 'Monday', subjects: ['DSA 9-10', 'DBMS 10-11', 'OS Lab 2-4'] },
  { day: 'Tuesday', subjects: ['CN 9-10', 'ML 11-12', 'OS 1-2'] },
  { day: 'Wednesday', subjects: ['DBMS 9-10', 'DSA Lab 10-12', 'ML 2-3'] },
  { day: 'Thursday', subjects: ['OS 9-10', 'CN Lab 11-1', 'DBMS 2-3'] },
  { day: 'Friday', subjects: ['ML 9-10', 'DSA 11-12', 'Seminar 2-4'] },
];

export const mockExams = [
  { subject: 'DBMS', date: '2026-05-10', daysLeft: 10, syllabus: ['ER Model', 'Normalization', 'SQL', 'Transactions'] },
  { subject: 'DSA', date: '2026-05-13', daysLeft: 13, syllabus: ['Arrays', 'Trees', 'Graphs', 'DP'] },
  { subject: 'OS', date: '2026-05-16', daysLeft: 16, syllabus: ['Processes', 'Memory', 'File System'] },
  { subject: 'CN', date: '2026-05-20', daysLeft: 20, syllabus: ['TCP/IP', 'Routing', 'Security'] },
];

export const mockAssignments = [
  { title: 'DBMS ER Diagram', subject: 'DBMS', due: '2026-05-01', status: 'pending' },
  { title: 'ML Data Preprocessing', subject: 'ML', due: '2026-05-05', status: 'in-progress' },
  { title: 'CN Socket Program', subject: 'CN', due: '2026-05-03', status: 'pending' },
  { title: 'OS Scheduling Simulation', subject: 'OS', due: '2026-04-30', status: 'submitted' },
];

export const mockPromptExamples = [
  "Plan my day. College 9 AM to 4 PM, DBMS assignment, OS revision 1 hour, gym at 7",
  "I'm free after 6 PM. Fit in coding, dinner, and exam revision",
  "Break down my ML project into smaller tasks",
  "I have a DBMS exam in 3 days. Make a study plan",
  "Move all low priority tasks to tomorrow",
  "Create a night routine starting at 10 PM",
  "I only have 2 hours. What should I do first?",
  "Reschedule my missed morning study session",
];

export const motivationalQuotes = [
  { text: "Bas shuru kar. Momentum will follow.", lang: "Hinglish" },
  { text: "Ek kadam aage badhao. Baki rasta khud milega.", lang: "Hindi" },
  { text: "The secret of getting ahead is getting started.", lang: "English" },
  { text: "Karo ya na karo, try karne ka koi option nahi. — Yoda vibes", lang: "Hinglish" },
  { text: "Thoda thoda karo, bahut kuch ho jayega.", lang: "Hindi" },
];
