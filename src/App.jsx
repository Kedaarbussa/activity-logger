import React, { useState, useEffect } from 'react';
import { Download, Upload } from 'phosphor-react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import Timeline from './components/Timeline';

function App() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('activity_log_10yr');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('activity_log_10yr', JSON.stringify(entries));
  }, [entries]);

  const addEntry = (text) => {
    const newEntry = {
      id: Date.now(),
      text,
      timestamp: new Date().toISOString(),
    };
    setEntries(prev => [newEntry, ...prev]);
  };

  const exportData = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `activity_log_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          if (confirm('This will merge imported data with existing entries. Continue?')) {
            // Basic merge based on IDs to avoid duplicates, or just concat if IDs unique enough
            // Let's use a Map to merge unique IDs
            const currentMap = new Map(entries.map(e => [e.id, e]));
            imported.forEach(e => currentMap.set(e.id, e));
            const merged = Array.from(currentMap.values()).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            setEntries(merged);
            alert('Import successful!');
          }
        } else {
          alert('Invalid file format.');
        }
      } catch (error) {
        alert('Error parsing JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="app-container">
      {/* Actions Bar */}
      <div style={{ position: 'fixed', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={exportData}
          style={{ padding: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--secondary-text)' }}
          title="Export Data"
        >
          <Download size={24} />
        </button>
        <label style={{ padding: '0.5rem', cursor: 'pointer', color: 'var(--secondary-text)' }} title="Import Data">
          <Upload size={24} />
          <input type="file" onChange={importData} style={{ display: 'none' }} accept=".json" />
        </label>
      </div>

      <Header />
      <InputArea onAddEntry={addEntry} />
      <Timeline entries={entries} />
    </div>
  );
}

export default App;
