import React, { useState, useRef, useEffect } from 'react';

export const Navigation = () => {
  const tabs = ['Dashboard', 'Cards', 'Budget', 'Transactions', 'More'];
  
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  // 1. State to track the position (left) and size (width) of the slider
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });
  
  // 2. Refs to access the actual DOM elements of the buttons
  const tabsRef = useRef([]);

  useEffect(() => {
    // 3. Find the index of the currently active tab
    const activeIndex = tabs.findIndex(tab => tab === activeTab);
    const currentTab = tabsRef.current[activeIndex];

    // 4. Update the slider to match the current tab's position and width
    if (currentTab) {
      setSliderStyle({
        left: currentTab.offsetLeft,
        width: currentTab.offsetWidth
      });
    }
  }, [activeTab]); // Re-run this math whenever the activeTab changes

  return (
    <nav className="nav-bar">
      <ul className="nav-list">
        
        {/* The Sliding Glider Div */}
        <div className="nav-glider" style={sliderStyle}></div>

        {/* The Menu Items */}
        {tabs.map((tab, index) => (
          <li
            key={tab}
            // Store the DOM element in our array of refs
            ref={el => (tabsRef.current[index] = el)}
            className={`nav-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab} {tab === 'More' && <i className="fas fa-chevron-down" style={{fontSize: '0.8rem', marginLeft: '5px'}}></i>}
          </li>
        ))}
      </ul>
    </nav>
  );
};