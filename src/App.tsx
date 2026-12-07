import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { IntakeProvider } from './state/IntakeContext';
import { HomePage } from './pages/HomePage';
import { SmartBottlePage } from './pages/SmartBottlePage';
import { DataPage } from './pages/DataPage';
import { MarketPage } from './pages/MarketPage';
import { FaqPage } from './pages/FaqPage';
import { HydrationPage } from './pages/HydrationPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <IntakeProvider>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hidratalas" element={<HydrationPage />} />
            <Route path="/okoskulacs" element={<SmartBottlePage />} />
            <Route path="/adatok" element={<DataPage />} />
            <Route path="/piackutatas" element={<MarketPage />} />
            <Route path="/gyik" element={<FaqPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </SiteLayout>
      </IntakeProvider>
    </BrowserRouter>
  );
}
