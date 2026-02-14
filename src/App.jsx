import React, { useState, useEffect } from 'react';
import { Download, Upload, SignOut } from 'phosphor-react';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./services/firebase";

import Header from './components/Header';
import InputArea from './components/InputArea';
import Timeline from './components/Timeline';
import Login from './components/Login';

function App() {
  const [user, setUser] = useState(null);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // 2. Data Listener (Real-time Sync)
  useEffect(() => {
    if (!user) {
      setEntries([]);
      return;
    }

    // Reference to: users/{userId}/logs
    const q = query(
      collection(db, "users", user.uid, "logs"),
      orderBy("timestamp", "desc") // Ensure we get them latest first
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dbEntries = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Firestore timestamps need conversion to string for our components
        timestamp: doc.data().timestamp?.toDate().toISOString() || new Date().toISOString()
      }));
      setEntries(dbEntries);
    });

    return () => unsubscribe();
  }, [user]);

  // 3. Add Entry (to Cloud)
  const addEntry = async (text) => {
    if (!user || !text.trim()) return;

    try {
      await addDoc(collection(db, "users", user.uid, "logs"), {
        text,
        timestamp: serverTimestamp(), // Use server time for accuracy
      });
    } catch (error) {
      console.error("Error adding entry: ", error);
      alert("Error saving to cloud. Check your internet connection.");
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  // Keep Export for manual backup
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

  // Import now parses JSON and pushes to Firestore
  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          if (confirm(`Found ${imported.length} entries. Import them to the cloud?`)) {
            let count = 0;
            for (const entry of imported) {
              let ts = entry.timestamp ? new Date(entry.timestamp) : new Date();
              await addDoc(collection(db, "users", user.uid, "logs"), {
                text: entry.text,
                timestamp: ts
              });
              count++;
            }
            alert(`Imported ${count} entries to the cloud!`);
          }
        }
      } catch (error) {
        console.error(error);
        alert('Error parsing JSON file or uploading.');
      }
    };
    reader.readAsText(file);
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5rem' }}>Loading...</div>;

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app-container">
      {/* Actions Bar */}
      <div style={{ position: 'fixed', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: '#888', marginRight: '1rem' }}>
          {user.email}
        </span>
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
        <button
          onClick={handleLogout}
          style={{ padding: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--secondary-text)' }}
          title="Sign Out"
        >
          <SignOut size={24} />
        </button>
      </div>

      <Header />
      <InputArea onAddEntry={addEntry} />
      <Timeline entries={entries} />
    </div>
  );
}

export default App;
