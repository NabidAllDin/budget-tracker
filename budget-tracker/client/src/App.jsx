import './App.css'
import { GlobalProvider } from './context/GlobalState';
import { Navigation } from './components/Navigation';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import StatsSection from './StatsSection'; // Import the new component

function App() {
  return (
    <GlobalProvider>
      <div className="app-wrapper">
        
        {/* Navigation Bar */}
        <div className="header-container">
           <Navigation />
        </div>

        <div className="container">
          
          {/* 1. NEW: Stats Section placed at the top (Full Width) */}
          {/* This replaces Balance and IncomeExpenses */}
          <StatsSection />

          <div className="dashboard-grid">
            
            {/* LEFT COLUMN: Add Transaction Form */}
            <div className="column-controls">
              <div className="card form-card">
                 <AddTransaction />
              </div>
            </div>

            {/* RIGHT COLUMN: History List */}
            <div className="column-history">
              <div className="card history-card">
                <TransactionList />
              </div>
            </div>

          </div>
        </div>
      </div>
    </GlobalProvider>
  )
}

export default App