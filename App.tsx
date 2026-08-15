import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold text-slate-900">
          ClinicAds Network — Admin Dashboard
        </h1>
        <p className="text-slate-500">
          Minimal starting point. Replace this with your real dashboard.
        </p>
        <Link
          to="/player"
          className="inline-block rounded-md bg-teal-600 px-4 py-2 text-white hover:bg-teal-700"
        >
          Go to /player
        </Link>
      </div>
    </div>
  );
}

function Player() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold text-slate-900">Player</h1>
        <p className="text-slate-500">
          This route loaded directly at /player — confirming the Vercel
          rewrite and Vite base path are configured correctly.
        </p>
        <Link to="/" className="text-teal-600 hover:underline">
          Back home
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/player" element={<Player />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
