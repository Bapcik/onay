import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';

import { Navigation } from './navigation/Navigation';
import { PaymentsList } from './components/PaymentsList';
import { AggregatedData } from './components/AggregatedData';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <header>
          <Navigation />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<PaymentsList />} />
            <Route path="/stats" element={<AggregatedData />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
