const STACK = [
  ["React 19", "Component-based user interface and hooks for state and side effects."],
  ["React Router 7", "Client-side routing between the Home, About and Contact pages."],
  ["Vite", "Development server and production build tool."],
  ["Open-Meteo API", "Free third-party REST API that returns current weather without an API key."],
  ["Local Storage", "Keeps the chosen temperature unit and theme after a refresh."],
];

export default function About() {
  return (
    <div>
      <h1>About Skycast</h1>
      <p>
        Skycast is a small weather application built as a learning project. It shows the
        current temperature, humidity and conditions for a list of cities around the world.
      </p>
      <h2>Build stack</h2>
      <ul className="stack">
        {STACK.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong> - {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
