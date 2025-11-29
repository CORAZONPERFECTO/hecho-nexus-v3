import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";

const Dashboard = () => (
    <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Hecho Nexus v3</h1>
        <p className="text-gray-600">Sistema reiniciado correctamente.</p>
        <p className="text-sm text-gray-400 mt-2">Esperando despliegue en Vercel.</p>
    </div>
);

const Auth = () => (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="p-8 bg-white rounded-lg shadow-md">
            <h1 className="text-xl font-bold mb-4">Autenticación v3</h1>
            <p>Próximamente...</p>
        </div>
    </div>
);

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/auth" element={<Auth />} />
            </Routes>
            <Toaster />
        </BrowserRouter>
    );
}

export default App;
