
"use client";

import { useState } from "react";

export default function Home() {
  const [activePage, setActivePage] = useState("Dashboard");

const [projects, setProjects] = useState<
  {
    id: number;
    name: string;
    client: string;
    description: string;
    status: string;
  }[]
>([]);

const [projectName, setProjectName] = useState("");
const [clientName, setClientName] = useState("");
const [projectDescription, setProjectDescription] = useState("");

const [tasks, setTasks] = useState<
  {
    id: number;
    title: string;
    project: string;
    employee: string;
    status: string;
  }[]
>([]);

const [taskTitle, setTaskTitle] = useState("");
const [selectedProject, setSelectedProject] = useState("");
const [selectedEmployee, setSelectedEmployee] = useState("Developer AI");


  const menuItems = [
    "Dashboard",
    "AI Employees",
    "Projects",
    "Tasks",
    "Activity",
    "Approvals",
    "Settings",
  ];


const employees = [
  {
    name: "Project Manager AI",
    role: "Team Coordinator",
    department: "Management",
    status: "Active",
    icon: "🧠",
    responsibilities: "Coordinates all AI teams, assigns tasks and monitors project progress.",
    skills: ["Planning", "Coordination", "Reporting"],
    access: "All project information"
  },
  {
    name: "Business Analyst AI",
    role: "Requirement Analyst",
    department: "Analysis",
    status: "Idle",
    icon: "📋",
    responsibilities: "Collects client requirements, identifies gaps and prepares SRS documents.",
    skills: ["Requirement Analysis", "Documentation"],
    access: "Client requirements"
  },
  {
    name: "Developer AI",
    role: "Software Developer",
    department: "Development",
    status: "Idle",
    icon: "💻",
    responsibilities: "Develops application features, writes code and fixes defects.",
    skills: ["Python", "React", "API Development"],
    access: "Assigned code repositories"
  },
  {
    name: "Testing AI",
    role: "QA Engineer",
    department: "Testing",
    status: "Idle",
    icon: "🧪",
    responsibilities: "Creates test cases, executes tests and reports defects.",
    skills: ["Playwright", "Functional Testing", "API Testing"],
    access: "Test environments"
  },
  {
    name: "Build & Release AI",
    role: "Release Engineer",
    department: "Release",
    status: "Idle",
    icon: "📦",
    responsibilities: "Manages application builds, versions and release packages.",
    skills: ["Build Management", "GitHub Actions"],
    access: "Build pipelines"
  },
  {
    name: "DevOps AI",
    role: "DevOps Engineer",
    department: "Operations",
    status: "Idle",
    icon: "☁️",
    responsibilities: "Manages environments, deployment and application monitoring.",
    skills: ["Docker", "Cloud", "CI/CD"],
    access: "Approved deployment environments"
  }
];

function createProject() {
  if (!projectName.trim() || !clientName.trim() || !projectDescription.trim()) {
    alert("Please fill in all project details.");
    return;
  }

  const newProject = {
    id: Date.now(),
    name: projectName,
    client: clientName,
    description: projectDescription,
    status: "Not Started",
  };
  const [selectedEmployee, setSelectedEmployee] = useState("Developer AI");

const [activities, setActivities] = useState<
  {
    id: number;
    employee: string;
    action: string;
    details: string;
    time: string;
  }[]
>([]);

  setProjects((previousProjects) => [
    ...previousProjects,
    newProject,
  ]);
  setActivities((previousActivities) => [
  {
    id: Date.now(),
    employee: "Project Manager AI",
    action: "Project Created",
    details: `New project ${projectName} created for ${clientName}.`,
    time: new Date().toLocaleString(),
  },
  ...previousActivities,
]);

  setProjectName("");
  setClientName("");
  setProjectDescription("");
}

function createTask() {
  if (!taskTitle.trim() || !selectedProject) {
    alert("Please enter a task and select a project.");
    return;
  }

  const newTask = {
    id: Date.now(),
    title: taskTitle,
    project: selectedProject,
    employee: selectedEmployee,
    status: "Pending",
  };

  setTasks((previousTasks) => [
    ...previousTasks,
    newTask,
  ]);

  setTaskTitle("");
  setSelectedProject("");
  setSelectedEmployee("Developer AI");
}



  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 md:flex">

      <aside className="w-full bg-slate-950 p-6 text-white md:min-h-screen md:w-64">
        <h1 className="mb-2 text-2xl font-bold">
          AI Company
        </h1>
        <p className="mb-10 text-sm text-slate-400">
          Your AI-powered workforce
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActivePage(item)}
              className={`w-full rounded-lg px-4 py-3 text-left text-sm transition ${
                activePage === item
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-12 rounded-xl bg-slate-800 p-4">
          <p className="font-semibold">Human Supervision</p>
          <p className="mt-2 text-xs text-slate-400">
            AI employees work with human approval for important actions.
          </p>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">
              {activePage}
            </h2>
            <p className="mt-2 text-slate-500">
              Welcome to your AI software company.
            </p>
          </div>

          <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
            <span className="text-sm font-medium">
              Admin Account
            </span>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "AI Employees", value: "06", icon: "👥" },
                { title: "Active Projects", value: "00", icon: "📁" },
                { title: "Pending Tasks", value: "00", icon: "📝" },
                { title: "Approvals", value: "00", icon: "🛡️" },
              ].map((card) => (
                <div key={card.title} className="rounded-xl bg-white p-6 shadow-sm">
                  <p className="text-2xl">{card.icon}</p>
                  <p className="mt-4 text-sm text-slate-500">
                    {card.title}
                  </p>
                  <h3 className="mt-1 text-3xl font-bold">
                    {card.value}
                  </h3>
                </div>
              ))}
            </div>

            <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-xl font-bold">
                AI Departments
              </h3>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {employees.map((employee) => (
                  <div
                    key={employee.name}
                    className="rounded-xl border border-slate-200 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{employee.icon}</span>
                      <span className={`rounded-full px-3 py-1 text-xs ${
                        employee.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-500"
                      }`}>
                        {employee.status}
                      </span>
                    </div>

                    <h4 className="mt-4 font-semibold">
                      {employee.name}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {employee.role}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">
                Recent Activity
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                No activities yet. Your AI workforce is ready.
              </p>
            </section>
          </>
        )}

        
{activePage === "AI Employees" && (
  <section>
    <div className="mb-6">
      <h3 className="text-xl font-bold">Your AI Workforce</h3>
      <p className="mt-2 text-slate-500">
        Manage your AI employees and their responsibilities.
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {employees.map((employee) => (
        <div
          key={employee.name}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-4xl">{employee.icon}</span>
            <span className={`rounded-full px-3 py-1 text-xs ${
              employee.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-slate-100 text-slate-500"
            }`}>
              {employee.status}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-bold">
            {employee.name}
          </h3>

          <p className="text-sm text-blue-600">
            {employee.role}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Department: {employee.department}
          </p>

          <div className="mt-5 border-t pt-4">
            <p className="font-semibold text-sm">
              Responsibilities
            </p>
            <p className="mt-2 text-sm text-slate-500">
              {employee.responsibilities}
            </p>
          </div>

          <div className="mt-4">
            <p className="font-semibold text-sm">Skills</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {employee.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-blue-50 px-2 py-1 text-xs text-blue-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-600">
              Access Permissions
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {employee.access}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
)}


{activePage === "Projects" && (
  <section>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-xl font-bold">Project Management</h3>
        <p className="mt-2 text-sm text-slate-500">
          Create and manage client projects.
        </p>
      </div>

      <span className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
        Total Projects: {projects.length}
      </span>
    </div>

    <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-bold">Create New Project</h3>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Project Name
          </label>
          <input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name"
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Client Name
          </label>
          <input
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Enter client name"
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Project Requirements
          </label>
          <textarea
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Describe what the client wants to build..."
            rows={4}
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <button
          onClick={createProject}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Create Project
        </button>
      </div>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-bold">All Projects</h3>

      {projects.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No projects created yet.
        </p>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-lg border border-slate-200 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-bold">{project.name}</h4>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                  {project.status}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Client: {project.client}
              </p>

              <p className="mt-3 text-sm text-slate-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
)}


{activePage === "Tasks" && (
  <section>
    <div className="mb-6">
      <h3 className="text-xl font-bold">Task Management</h3>
      <p className="mt-2 text-sm text-slate-500">
        Assign and monitor work across your AI employees.
      </p>
    </div>

    <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-bold">Create New Task</h3>

      <div className="space-y-4">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Task Name
          </label>
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter task name"
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Select Project
          </label>
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="w-full rounded-lg border p-3 text-sm"
          >
            <option value="">Choose a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.name}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Assign to AI Employee
          </label>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            className="w-full rounded-lg border p-3 text-sm"
          >
            {employees.map((employee) => (
              <option key={employee.name} value={employee.name}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={createTask}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Assign Task
        </button>

      </div>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-5 flex justify-between">
        <h3 className="text-lg font-bold">All Tasks</h3>
        <span className="text-sm text-slate-500">
          Total: {tasks.length}
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No tasks assigned yet.
        </p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="rounded-lg border border-slate-200 p-5"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <h4 className="font-semibold">{task.title}</h4>
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs text-yellow-700">
                  {task.status}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Project: {task.project}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Assigned to: {task.employee}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
)}

{activePage !== "Dashboard" &&
 activePage !== "AI Employees" &&
 activePage !== "Projects" &&
 activePage !== "Tasks" && (
  <section className="rounded-xl bg-white p-8 shadow-sm">
    <h3 className="text-xl font-bold">{activePage}</h3>
    <p className="mt-3 text-slate-500">
      This module will be developed in the next stages.
    </p>
  </section>
)}




      </main>
    </div>
  );
}
