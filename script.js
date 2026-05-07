const projects = [
  {
    title: "Portfolio Website",
    description: "Personal responsive portfolio built with HTML, CSS, JS"
  },
  {
    title: "Student System",
    description: "CRUD system using PHP and MySQL"
  },
  {
    title: "Network Simulation",
    description: "Cisco Packet Tracer network topology"
  }
];

const container = document.getElementById("project-list");

projects.forEach(p => {
  const div = document.createElement("div");
  div.className = "project";
  div.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.description}</p>
  `;
  container.appendChild(div);
});