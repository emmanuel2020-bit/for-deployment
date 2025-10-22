import "./App.css";
import Navbar from "./components/Navbar";
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <AppRouter />
      </main>
      <footer className="footer">
        <p>&copy; 2024 The Modern Barber. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
