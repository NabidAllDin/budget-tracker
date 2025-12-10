import React, { useContext } from 'react';
import { GlobalContext } from './context/GlobalState';
import './StatsSection.css';

const StatsSection = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1);

  const formatMoney = (amount) => {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };

  return (
    <div className="stats-container">
      
      {/* 1. BUDGET CARD (Wide & Chart on Right) */}
      <div className="stat-card budget-card">
        <div className="card-header">
          <span className="card-title">Budget</span>
          <div className="pill-container">
            <span className="pill">This Day</span>
            <span className="pill active">This Month</span>
            <span className="pill">This Year</span>
          </div>
        </div>

        {/* Flex container to put Text on Left, Chart on Right */}
        <div className="budget-main-content">
          <div className="budget-text">
            <h1>{formatMoney(total)}</h1>
            <span>used from $25,000.00</span>
          </div>

          <div className="chart-container">
            {/* Generating 25 bars for that dense look */}
            {[...Array(25)].map((_, i) => (
              <div 
                key={i} 
                className="chart-bar"
                style={{
                  height: `${Math.random() * 60 + 20}%`,
                  // Alternating colors like the screenshot (Blue / Purple / Green mix)
                  background: i % 2 === 0 ? '#00d4ff' : '#6f42c1'
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. INCOMES CARD (Teal Gradient) */}
      <div className="stat-card income-card">
        <div className="card-header">
          <span className="card-title">Incomes</span>
          <div className="icon-box green-box">
            <i className="fas fa-wallet"></i>
          </div>
        </div>
        <div>
          <h1 className="amount-text">{formatMoney(income)}</h1>
          <div className="trend-info">
             <span>+$487.00 from last month</span>
             <span className="trend-percentage green">↑ 10.5%</span>
          </div>
        </div>
      </div>

      {/* 3. EXPENSES CARD (Dark) */}
      <div className="stat-card expense-card">
        <div className="card-header">
          <span className="card-title">Expenses</span>
          <div className="icon-box lime-box">
            <i className="fas fa-calendar-minus"></i>
          </div>
        </div>
        <div>
          <h1 className="amount-text">{formatMoney(expense)}</h1>
          <div className="trend-info">
             <span>+$230.00 from last month</span>
             <span className="trend-percentage orange">↑ 12.5%</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default StatsSection;