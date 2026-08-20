export const education = [
  {
    title: 'Master of Computer Applications — MCA',
    institution: 'CHRIST (Deemed to be University)',
    location: 'Bangalore, India',
    duration: '2026 – Present',
    focus: ['Full Stack Development', 'Advanced Database Technologies', 'Cloud Computing', 'Big Data', 'Software Engineering', 'Artificial Intelligence', 'Machine Learning'],
    type: 'current',
  },
  {
    title: 'Bachelor of Computer Applications — Artificial Intelligence & Data Science',
    institution: 'Graphic Era (Deemed to be University)',
    location: 'Dehradun, India',
    duration: '2023 – 2026',
    cgpa: '9.08 / 10',
    coursework: ['Machine Learning', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Software Engineering'],
    type: 'previous',
  },
];

export function getEducation() {
  return education;
}
