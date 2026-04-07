import AppHeader from "./components/Header";
import './App.css';

function App() {
  const currentYear = new Date().getFullYear();

  const yearElement = (
    <div className="year-badge">
      The current year is {currentYear}
    </div>
  );

  return (
    <>
      <AppHeader />
      <main className="main-container">
        <div className="hero-card">
          <h1 className="hero-title">
            My AI Journey Begins
          </h1>
          {/* <p className="hero-subtitle">
            Exploring the bounds of React, Vite, and artificial intelligence in a stunning new interface.
          </p> */}
          {yearElement}
        </div>
      </main>
    </>
  );
}

export default App;
