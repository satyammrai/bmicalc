import React, { useState } from 'react';
import components from './components/theme.jsx';
const App = () => {
  // --- 1. STATES ---
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');
  const [statusColor, setStatusColor] = useState('#333');
  
  // DARK MODE KI STATE: false matlab light mode, true matlab dark mode
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- 2. LOGIC FUNCTIONS ---
  const calculateBmi = (e) => {
    e.preventDefault();
    if (!weight || !height) {
      alert('Please enter valid weight and height!');
      return;
    }
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setMessage('Underweight 😟');
      setStatusColor('#ffcc00');
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setMessage('Normal Weight 😎');
      setStatusColor('#2ecc71');
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setMessage('Overweight 😮');
      setStatusColor('#e67e22');
    } else {
      setMessage('Obese 🚨');
      setStatusColor('#e74c3c');
    }
  };

  const reload = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setMessage('');
  };

  // DARK MODE TOGGLE FUNCTION: Yeh true ko false aur false ko true karega
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // --- 3. DYNAMIC STYLES (Light/Dark ke hisaab se colors badlenge) ---
  const styles = {
    appContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f4f6f9', // Dynamic Background
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      transition: 'all 0.3s ease',
    },
    card: {
      backgroundColor: isDarkMode ? '#2d2d2d' : '#ffffff', // Dynamic Card Background
      padding: '30px',
      borderRadius: '15px',
      boxShadow: isDarkMode ? '0 10px 25px rgba(0,0,0,0.5)' : '0 10px 25px rgba(0,0,0,0.1)',
      width: '100%',
      maxWidth: '400px',
      textAlign: 'center',
      position: 'relative',
      transition: 'all 0.3s ease',
    },
    themeBtn: {
      position: 'absolute',
      top: '15px',
      right: '15px',
      background: 'none',
      border: 'none',
      fontSize: '22px',
      cursor: 'pointer',
    },
    heading: {
      marginBottom: '25px',
      color: isDarkMode ? '#ffffff' : '#2c3e50', // Dynamic Text
      fontSize: '24px',
    },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left', gap: '5px' },
    label: { fontWeight: '600', color: isDarkMode ? '#e0e0e0' : '#34495e' },
    input: {
      padding: '12px',
      borderRadius: '8px',
      border: isDarkMode ? '1px solid #555' : '1px solid #ccc',
      backgroundColor: isDarkMode ? '#444' : '#fff', // Dynamic Input BG
      color: isDarkMode ? '#fff' : '#000', // Dynamic Input Text
      fontSize: '16px',
      outline: 'none',
    },
    btnGroup: { display: 'flex', gap: '10px', marginTop: '10px' },
    btnSubmit: {
      flex: 2,
      padding: '12px',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    btnReload: {
      flex: 1,
      padding: '12px',
      backgroundColor: isDarkMode ? '#555' : '#bdc3c7',
      color: isDarkMode ? '#fff' : '#333',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
    },
    resultContainer: { marginTop: '25px', paddingTop: '20px', borderTop: isDarkMode ? '2px dashed #555' : '2px dashed #eee' },
    resultTitle: { fontSize: '20px', color: isDarkMode ? '#ffffff' : '#2c3e50', margin: '0 0 10px 0' },
    resultMessage: { fontSize: '22px', fontWeight: 'bold', margin: 0 }
  };

  // --- 4. UI STRUCTURE ---
  return (
    <div style={styles.appContainer}>
      <div style={styles.card}>
        
        {/* Dark Mode Toggle Button */}
        <button onClick={toggleDarkMode} style={styles.themeBtn}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>

        <h2 style={styles.heading}>⚡ Mast BMI Calculator ⚡</h2>
        
        <form onSubmit={calculateBmi} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Weight (kg)</label>
            <input 
              type="number" 
              placeholder="e.g. 70" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)} 
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Height (cm)</label>
            <input 
              type="number" 
              placeholder="e.g. 175" 
              value={height} 
              onChange={(e) => setHeight(e.target.value)} 
              style={styles.input}
            />
          </div>

          <div style={styles.btnGroup}>
            <button type="submit" style={styles.btnSubmit}>Calculate</button>
            <button type="button" onClick={reload} style={styles.btnReload}>Reload</button>
          </div>
        </form>

        {bmi && (
          <div style={styles.resultContainer}>
            <h3 style={styles.resultTitle}>Your BMI is: <span style={{color: statusColor}}>{bmi}</span></h3>
            <p style={{...styles.resultMessage, color: statusColor}}>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;