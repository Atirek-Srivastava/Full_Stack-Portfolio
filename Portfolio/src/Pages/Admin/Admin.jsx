import React, { useState, useEffect, useContext } from 'react';
import { PortfolioContext } from '../../context/PortfolioContext';
import './Admin.css';

const AdminLogin = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="admin-login-container">
      <form onSubmit={handleLogin} className="admin-login-form">
        <h2>Admin Login</h2>
        {error && <p className="error">{error}</p>}
        <input 
          type="text" 
          placeholder="Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

const AdminDashboard = ({ token, setToken }) => {
  const { data, refetch } = useContext(PortfolioContext);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('content');
  const [editSection, setEditSection] = useState(null);
  const [formData, setFormData] = useState('');

  useEffect(() => {
    if (activeTab === 'messages') {
      fetchMessages();
    }
  }, [activeTab]);

  const fetchMessages = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await res.json();
      if (res.ok) setMessages(json);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
  };

  const startEdit = (sectionName) => {
    setEditSection(sectionName);
    setFormData(JSON.stringify(data?.[sectionName], null, 2));
  };

  const saveContent = async () => {
    try {
        let parsedData;
        try {
            parsedData = JSON.parse(formData);
        } catch(e) {
            alert('Invalid JSON! Please fix formatting before saving.');
            return;
        }

        const res = await fetch(`http://localhost:5000/api/content/${editSection}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ data: parsedData })
        });
        
        if (res.ok) {
            alert('Saved successfully!');
            setEditSection(null);
            refetch(); // Refresh public context
        } else {
            alert('Failed to save');
        }
    } catch (err) {
        alert('Error saving content');
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Portfolio Admin</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>
      
      <div className="admin-body">
        <nav className="admin-nav">
          <button className={activeTab === 'content' ? 'active' : ''} onClick={() => setActiveTab('content')}>Manage Content</button>
          <button className={activeTab === 'messages' ? 'active' : ''} onClick={() => setActiveTab('messages')}>View Messages ({messages.filter(m=>!m.read).length} new)</button>
        </nav>

        <main className="admin-main">
          {activeTab === 'content' && (
            <div className="content-manager">
              <h2>Portfolio Sections</h2>
              {!editSection ? (
                  <div className="section-list">
                    {Object.keys(data || {}).map(key => (
                        <div key={key} className="section-card">
                            <h3>{key.toUpperCase()}</h3>
                            <button onClick={() => startEdit(key)}>Edit JSON</button>
                        </div>
                    ))}
                  </div>
              ) : (
                  <div className="editor-container">
                    <h3>Editing: {editSection.toUpperCase()}</h3>
                    <p className="editor-hint">Edit the JSON object below to update content.</p>
                    <textarea 
                        value={formData} 
                        onChange={(e) => setFormData(e.target.value)}
                        rows="15"
                    />
                    <div className="editor-actions">
                        <button onClick={saveContent} className="save-btn">Save Changes</button>
                        <button onClick={() => setEditSection(null)} className="cancel-btn">Cancel</button>
                    </div>
                  </div>
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="message-manager">
              <h2>Contact Submissions</h2>
              {messages.length === 0 ? <p>No messages yet.</p> : (
                  <ul className="message-list">
                      {messages.map(msg => (
                          <li key={msg._id} className={`message-item ${msg.read ? 'read' : 'unread'}`}>
                              <div className="msg-header">
                                  <strong>{msg.name}</strong> ({msg.email}) - {new Date(msg.createdAt).toLocaleDateString()}
                              </div>
                              <p>{msg.message}</p>
                          </li>
                      ))}
                  </ul>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const Admin = () => {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  
  return token ? <AdminDashboard token={token} setToken={setToken} /> : <AdminLogin setToken={setToken} />;
};

export default Admin;
