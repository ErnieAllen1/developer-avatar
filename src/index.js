import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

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
      <Skill skill="React" emoji="💪🏾" color="red" />
      <Skill skill="HTML and CSS" emoji="💪🏾" color="green" />
      <Skill skill="Javascript" emoji="💪🏾" color="pink" />
      <Skill skill="Java" emoji="💪🏾" color="yellow" />
      <Skill skill="Kotlin" emoji="💪🏾" color="white" />
    </div>
  );
}
function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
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
