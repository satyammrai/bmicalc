import React, { useState, useEffect } from 'react';

const App = () => {
  // 1. Shuru me hum state ko 'false' (light) rakhte hain
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 2. useEffect page load hote hi chalega aur user ke system ka mode detect karega
  useEffect(() => {
    // Yeh line check karti hai ki kya user ke system/browser me Dark Mode enable hai
    const systemSetting = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Agar system me dark mode hai, toh hamari state ko true (dark) kar do
    if (systemSetting.matches) {
      setIsDarkMode(true);
    }

    // Ek listener lagate hain taaki agar user use karte-karte system ka mode badle, 
    // toh hamari app bhi turant apna rang badal le
    const handleChange = (e) => {
      setIsDarkMode(e.matches);
    };

    systemSetting.addEventListener('change', handleChange);
    
    // Cleanup listener when component unmounts
    return () => systemSetting.removeEventListener('change', handleChange);
  }, []);

  // Manual toggle karne ke liye function (agar user khud badalna chahe)
  const toggleMode = () => {
    setIsDarkMode(!isDarkMode);
  };


  };

 // 4. Aur iske theek niche aapka HTML/JSX return hoga
  return (
    <div style={styles.appContainer}>
      <div style={styles.card}>
        {/* Toggle Button */}
        <button onClick={toggleDarkMode} style={styles.themeBtn}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>

        <h2 style={styles.heading}>⚡ Mast BMI Calculator ⚡</h2>
        {/* Baaki ka form aur inputs */}
      </div>
    </div>
  );
};

export default App;