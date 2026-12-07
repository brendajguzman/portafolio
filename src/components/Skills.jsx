const groups = [
  {
    label: "Backend",
    skills: [
      "PHP",
      "Laravel",
      "Java",
      "Spring Boot",
      "C#",
      ".NET",
      "Python",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JSON",
    ],
  },
  {
    label: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Bootstrap",
      "Tailwind CSS",
      "jQuery",
      "Responsive Design",
    ],
  },
  {
    label: "Bases de datos",
    skills: [
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "SQLite",
      "MongoDB",
      "MariaDB",
    ],
  },
  {
    label: "Herramientas y metodologías",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "VS Code",
      "Postman",
      "Docker",
      "WordPress",
      "Figma",
      "Jira",
      "Azure DevOps",
      "Scrum",
      "Kanban",
      "MVC",
      "POO",
      "Arquitectura Web",
    ],
  },
];

export default function Skills() {
  return (
    <section id="habilidades" className="py-16 max-w-5xl mx-auto px-6">
      <h2 className="font-display text-3xl font-bold text-text mb-2">
        Habilidades
      </h2>

      <div className="w-10 h-1 bg-primary rounded mb-8" />

      <div className="grid sm:grid-cols-2 gap-4">
        {groups.map((group) => (
          <div
            key={group.label}
            className="bg-surface border border-border rounded-xl p-4
            hover:border-primary/50 transition-colors duration-300"
          >
            <h3
              className="font-display text-xs font-bold text-accent
              tracking-widest uppercase mb-3"
            >
              {group.label}
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md text-xs
                  bg-background border border-border text-text
                  hover:border-primary hover:text-primary
                  transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
