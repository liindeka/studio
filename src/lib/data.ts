import type { ResumeData } from "@/types";

export const initialResumeData: ResumeData = {
  fullName: "Sbahle Ngidi",
  email: "sbahle.ngidi@email.com",
  phoneNumber: "(123) 456-7890",
  linkedIn: "https://linkedin.com/in/sbahlengidi",
  summary: "A passionate and results-driven professional with experience in software development and project management. Eager to leverage technical skills to build innovative solutions.",
  experience: [
    {
      id: "exp1",
      jobTitle: "Software Engineer",
      company: "Tech Solutions Inc.",
      startDate: "Jan 2021",
      endDate: "Present",
      description: "- Developed and maintained web applications using React and Node.js.\n- Collaborated with cross-functional teams to define and ship new features.\n- Improved application performance by 20% through code optimization.",
    },
  ],
  education: [
    {
      id: "edu1",
      degree: "Bachelor of Science in Computer Science",
      school: "University of Technology",
      graduationDate: "Dec 2020",
    },
  ],
  skills: "JavaScript, TypeScript, React, Node.js, Python, SQL, Docker, AWS",
};
