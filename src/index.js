import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const skills = [
  { skill: "React", level: "Beginner", color: "red" },
  { skill: "HTML and CSS", level: "Intermediate", color: "green" },
  { skill: "Javascript", level: "Advanced", color: "pink" },
  { skill: "Java", level: "Beginner", color: "yellow" },
  { skill: "Kotlin", level: "Beginner", color: "white" },
];
function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}
function Intro() {
  return (
    <div>
      <h1>Ernest</h1>
      <p>
        Front-end developer. I enjoy building responsive websites, apps and old
        school RPGs. When not coding games, I enjoy playing them and watching
        sports.
      </p>
    </div>
  );
}
function Avatar() {
  return <img className="avatar" src="avatar.jpg" alt="avatar" />;
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <Skill skillObj={skill} key={skill.skill} />
      ))}
    </div>
  );
}
function Skill({ skillObj }) {
  return (
    <div className="skill" style={{ backgroundColor: skillObj.color }}>
      <span>{skillObj.skill}</span>
      <span>{skillObj.level === "Beginner" && "🤓"}</span>
      <span>{skillObj.level === "Intermediate" && "💪🏾"}</span>
      <span>{skillObj.level === "Advanced" && "🥸"}</span>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
