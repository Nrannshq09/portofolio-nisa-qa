async function loadComponent(targetId, filePath) {
  const container = document.getElementById(targetId);
  if (!container) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to load ${filePath}`);
    }
    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("qa-component", "components/qa.html");
  await loadComponent("skill-component", "components/skill.html");
  await loadComponent("project-component", "components/project.html");
  await loadComponent("contact-component", "components/contact.html");
});