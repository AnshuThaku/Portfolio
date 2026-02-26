const portfolioData = {
  profile: {
    name: "Anshu Kumar",
    title: "Full-Stack Developer (MERN) & Java Enthusiast",
    location: "Bhopal, India",
    phone: "6204700389",
    email: "anshuthit@gmail.com",
    summary:
      "Motivated engineering student with strong fundamentals in Java, MERN Stack basics, and problem solving. Experienced in building backend-focused web applications with authentication, database management, and REST API development. Currently seeking internship opportunities to grow as a software developer.",
    social: {
      github: "https://github.com/AnshuThaku",
      linkedin: "https://linkedin.com/in/anshukumar"
    }
  },
  skills: {
    Programming: ["Java", "JavaScript"],
    Frontend: ["HTML", "CSS", "EJS", "React.js"],
    Backend: ["Node.js", "Express.js", "REST APIs", "Authentication (Session & JWT)"],
    Database: ["MongoDB", "CRUD Operations", "Schema Design"],
    Tools: ["GitHub", "Postman"]
  },
  projects: [
    {
      id: 1,
      name: "Property Listing Web Application",
      description:
        "Full-stack property management system with session-based authentication & authorization, middleware implementation, Cloudinary + Multer integration for image uploads, RESTful API development, and MongoDB CRUD operations.",
      tech: ["Node.js", "Express.js", "MongoDB", "EJS", "Cloudinary", "Multer"],
      link: "https://github.com/AnshuThaku"
    },
    {
      id: 2,
      name: "E-Commerce Platform",
      description:
        "Robust backend for product, user & order management featuring JWT-based authentication, PayPal payment gateway integration, and thorough API security & validation.",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT", "PayPal API"],
      link: "https://github.com/AnshuThaku"
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering – Information Technology",
      institution: "Technocrats Institute of Technology, Bhopal",
      period: "2022 – 2026",
      grade: "CGPA: 7.80 (up to 6th semester)"
    },
    {
      degree: "Class XII – BSEB",
      institution: "Bihar School Examination Board",
      period: "2021",
      grade: "61%"
    },
    {
      degree: "Class X – CBSE",
      institution: "Central Board of Secondary Education",
      period: "2019",
      grade: "68%"
    }
  ],
  achievements: [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      description: "Earned the AZ-900 certification from Microsoft, demonstrating foundational cloud knowledge."
    },
    {
      title: "650+ DSA Problems Solved",
      description: "Solved 650+ Easy to Medium difficulty Data Structures & Algorithms problems on CodeChef."
    }
  ],
  softSkills: ["Problem Solving", "Adaptability", "Team Collaboration", "Willingness to Learn"]
}

export default portfolioData
