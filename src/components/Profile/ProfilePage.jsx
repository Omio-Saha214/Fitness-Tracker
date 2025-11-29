import { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import './ProfilePage.css';

const ProfilePage = () => {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    dailyWaterGoal: 2500
  });
  const { currentUser, logout } = useAuth();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const docRef = doc(db, 'users', currentUser.uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      setProfile(docSnap.data());
    }
  };

  const handleSave = async () => {
    await updateDoc(doc(db, 'users', currentUser.uid), {
      ...profile,
      updatedAt: new Date()
    });
    setEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="container profile-container">
      <div className="card">
        <div className="profile-header">
          <h2>Profile</h2>
          <button onClick={() => setEditing(!editing)} className="btn-edit">
            {editing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        <div className="form-group">
          <label className="input-label">Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({...profile, name: e.target.value})}
            disabled={!editing}
            className="input"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="input-label">Age</label>
            <input
              type="number"
              value={profile.age}
              onChange={(e) => setProfile({...profile, age: e.target.value})}
              disabled={!editing}
              className="input"
            />
          </div>
          <div className="form-group">
            <label className="input-label">Gender</label>
            <select
              value={profile.gender}
              onChange={(e) => setProfile({...profile, gender: e.target.value})}
              disabled={!editing}
              className="input"
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="form-group">
            <label className="input-label">Height (cm)</label>
            <input
              type="number"
              value={profile.height}
              onChange={(e) => setProfile({...profile, height: e.target.value})}
              disabled={!editing}
              className="input"
            />
          </div>
          <div className="form-group">
            <label className="input-label">Weight (kg)</label>
            <input
              type="number"
              value={profile.weight}
              onChange={(e) => setProfile({...profile, weight: e.target.value})}
              disabled={!editing}
              className="input"
            />
          </div>
        </div>

        {editing && (
          <button onClick={handleSave} className="btn btn-primary" style={{width: '100%', marginBottom: '1rem'}}>
            Save Changes
          </button>
        )}

        <button onClick={logout} className="btn btn-danger" style={{width: '100%'}}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;