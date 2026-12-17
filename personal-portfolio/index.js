const projects = [
  {
    Title: "Resume-Aaron Jessop",
    url: "#",
    Description:
      "My resume is the first project I ever made, and it was cool to see come together because it sparked my interest in coding.",
  },
  {
    Title: "Car Dealership Inventory Management App",
    url: "#",
    Description:
      "An application that allows users to view, add or remove vehicles to and from a car inventory and sets by year, make and model.",
  },
  {
    Title: "Food Delivery Walkthrough",
    url: "https://staticwebapp-vercel.vercel.app/code-along/food-delivery-walkthrough/",
    Description:
      "An online food delivery service app because who doesn't love food!",
  },
];

const projectsSection = document.getElementById("projects-section");
const projectList = document.createElement("ul");

//Create a variable to use for each project
let i = 1;
//Loops over the array of project objects and create a list item for each project
projects.forEach((project) => {
  const listItem = document.createElement("li");
  listItem.className = "project";

  //Creates the anchor tag and sets up attributes
  const link = document.createElement("a");
  link.setAttribute("href", project.url);

  //Create a string id for each project with the variable i
  const id = `project-${i}`;
  //If the project has a url, open the link inside a new tab
  if (project.url !== "#") {
    link.setAttribute("target", "_blank");
  } else {
    link.setAttribute("href", `#${id}`);
  }
  //Counts iterations for each project
  i++;

  //Create a header for the title that is nested in the link
  const titleHeader = document.createElement("h3");
  titleHeader.textContent = project.Title;
  titleHeader.setAttribute("id", id);
  link.appendChild(titleHeader);

  //Create the paragraph for the description and add a base class
  const paragraphDescription = document.createElement("p");
  paragraphDescription.textContent = project.Description;
  paragraphDescription.classList.add("paragraph-description");

  //Group together the list items and add it to the unordered list
  listItem.appendChild(link);
  listItem.appendChild(paragraphDescription);

  //Append the list item to the project list and then append the project list to the projects section
  projectList.appendChild(listItem);
  projectsSection.appendChild(projectList);

  //Toggle the visibility of each project's description when the title is clicked
  titleHeader.addEventListener("click", (event) => {
    paragraphDescription.classList.toggle("active");
    titleHeader.classList.toggle("active");
  });
});
