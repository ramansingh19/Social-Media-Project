import { Routes, Route } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <h1 className="text-4xl font-bold text-blue-600">
                Welcome to Socially!
            </h1>
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
        </Routes>
    );
}

export default App;