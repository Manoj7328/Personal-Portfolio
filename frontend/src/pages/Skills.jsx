function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Node JS",
    "MongoDB",
    "Express JS",
    "Java",
    "Python",
    "Git & GitHub"
  ];

  return (
    <div className="container">
      <h1>Technical Skills</h1>

      <div className="skills-grid">
        {skills.map((skill,index)=>(
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;