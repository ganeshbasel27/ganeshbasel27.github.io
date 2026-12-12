/* =========================================================
   RESUME (Experience, Education, Skills)  |  बायोडाटा
   ---------------------------------------------------------
   Shown on the Portfolio page and the About page.
   To add a job: copy one { ... } block in "experience" and edit it.
   नयाँ काम थप्न "experience" भित्रको एउटा { ... } ब्लक कपी गर्नुहोस्।
   ========================================================= */

window.RESUME = {
  // Put your resume PDF in assets/docs/ (leave "" to hide the download button)
  pdf: "assets/docs/ganesh-basel-resume.pdf",

  experience: [
    {
      role: "Onsite Support & Customer Support Representative",
      company: "DishHome Fibernet Pvt. Ltd.",
      period: "Mar 2025 – Jul 2026 · 16 months",
      points: [
        "Coordinated with technical teams to ensure timely issue resolution.",
        "Managed customer support tickets until resolution.",
        "Assisted in troubleshooting internet connectivity and network issues.",
        "Maintained service quality and customer satisfaction.",
        "Worked with team members to achieve daily service targets."
      ]
    },
    {
      role: "Intern",
      company: "Everest Bank Limited, Lagankhel, Lalitpur",
      period: "Internship",
      points: [
        "Assisted with documentation and data entry.",
        "Supported customer service operations.",
        "Handled customer inquiries professionally.",
        "Developed organizational, communication and teamwork skills."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Business Studies (BBS)",
      school: "Tribhuvan University",
      period: "Third year (running) · Expected graduation 2027",
      note: "Studying business while creating content and working in customer support."
    }
  ],

  // Professional skills (shown on About page)
  skills: [
    "MS Office (Word, Excel, PowerPoint)", "Customer Service", "Team Coordination",
    "Problem Solving", "Communication", "Time Management", "Documentation & Reporting"
  ]
};
