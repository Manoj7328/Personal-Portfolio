function Projects() {

  const projects = [
    {
      title:"Reusable Item Exchange Platform",
      description:"Platform for exchanging reusable items using React, Node.js and MongoDB."
    },
    {
      title:"Smart Bus Tracking System",
      description:"Real-time bus tracking system using GPS technology."
    },
    {
      title:"Personal Portfolio Website",
      description:"Responsive portfolio website developed using React."
    }
  ];

  return (
    <div className="container">
      <h1>Projects</h1>

      <div className="projects-grid">
        {projects.map((project,index)=>(
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;