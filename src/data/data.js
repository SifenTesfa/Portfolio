export const email = 'sifentt@gmail.com';
export const github = 'https://github.com/SifenTesfa';

export const skillGroups = [
  { title: 'Programming and Data', skills: ['Python', 'R', 'SQL', 'PySpark'] },
  { title: 'Machine Learning', skills: ['TensorFlow', 'CNNs', 'Supervised learning'] },
  { title: 'Statistics and Analytics', skills: ['Statistical analysis', 'Linear regression', 'Data visualization'] },
  { title: 'Databases', skills: ['MongoDB', 'MySQL'] },
  { title: 'Software Engineering', skills: ['React', 'Node.js', 'Laravel', 'REST APIs'] },
  { title: 'Development Tools', skills: ['Git'] },
];

export const projects = [
  {
    id: 'pneumonia-detection',
    title: 'Pneumonia Detection from Chest X-Ray Images',
    category: 'Computer vision',
    expertise: 'Machine Learning',
    preview: 'Chest X-ray classification with a CNN',
    problem: 'Can a model learn to identify signs of pneumonia from chest X-ray images?',
    methodology: 'Use chest X-rays as inputs to a convolutional neural network for supervised image classification. The model is implemented in Python with TensorFlow.',
    tools: ['Python', 'TensorFlow', 'CNN'],
    workflow: ['Chest X-ray image', 'TensorFlow CNN', 'Image classification'],
  },
  {
    id: 'anorexia-treatment',
    title: 'Statistical Analysis of Anorexia Treatment Outcomes',
    category: 'Applied statistics',
    expertise: 'Statistical Analysis',
    preview: 'Regression on outcomes from 72 patients',
    problem: 'How do outcomes vary across anorexia treatments in a dataset of 72 patients?',
    methodology: 'Use statistical analysis in R to examine the treatment outcome data and apply regression to assess relationships between treatment and outcome.',
    tools: ['R', 'Statistical analysis', 'Regression'],
  },
  {
    id: 'smart-hydroponics',
    title: 'Smart Hydroponics and Plant Disease Detection',
    category: 'IoT & computer vision',
    expertise: 'Software Engineering',
    preview: 'Raspberry Pi, MongoDB, and plant image classification',
    problem: 'How can a smart hydroponics system incorporate plant disease detection from images?',
    methodology: 'Combine Raspberry Pi for the IoT component, MongoDB for data storage, and TensorFlow image classification for plant disease detection.',
    tools: ['Raspberry Pi', 'TensorFlow', 'MongoDB', 'IoT', 'Image classification'],
    repository: { url: 'https://github.com/SifenTesfa/Disease-Detection', label: 'Plant disease notebooks' },
  },
];

export const experience = [
  { organization: 'Geda Software Company', role: 'Software Developer', period: '2022–2026' },
  { organization: 'Hahucloud', role: 'Software Developer Intern', period: '2024' },
  { organization: 'Oromia International Bank', role: 'Web Application Developer Intern', period: '2023' },
];

export const education = [
  { organization: 'University of Messina', role: 'MSc Data Science', period: '2025–Present' },
  { organization: 'Adama Science and Technology University', role: 'BSc Computer Science and Engineering', period: '2022–2025' },
];
