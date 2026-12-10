import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import AlunosPage from './pages/AlunosPage';
import ChamadasPage from './pages/ChamadasPage';
import DashboardPage from './pages/DashboardPage';
import NotasPage from './pages/NotasPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/alunos" element={<AlunosPage />} />
          <Route path="/notas" element={<NotasPage />} />
          <Route path="/chamadas" element={<ChamadasPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
