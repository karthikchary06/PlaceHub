import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../redux/slices/authSlice';
import { addNotification } from '../redux/slices/notificationSlice';
import { User, Mail, Phone, GraduationCap, Code, BookOpen, Save, Plus, X, Edit2 } from 'lucide-react';

const BRANCHES = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'CHEM', 'MATH'];

export default function Profile() {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });
  const [newSkill, setNewSkill] = useState('');
  const [newProject, setNewProject] = useState('');

  const handleSave = () => {
    dispatch(updateUser(form));
    dispatch(addNotification({ title: 'Profile Updated', message: 'Your profile has been saved successfully.' }));
    setEditing(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !form.skills?.includes(newSkill.trim())) {
      setForm(f => ({ ...f, skills: [...(f.skills || []), newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (s) => setForm(f => ({ ...f, skills: f.skills.filter(sk => sk !== s) }));
  const addProject = () => {
    if (newProject.trim()) {
      setForm(f => ({ ...f, projects: [...(f.projects || []), newProject.trim()] }));
      setNewProject('');
    }
  };
  const removeProject = (p) => setForm(f => ({ ...f, projects: f.projects.filter(pr => pr !== p) }));

  const applications = useSelector(s => s.applications.applications);
  const apps = applications.filter(a => a.studentId === user?.id);

  return (
    <div className="max-w-4xl animate-fade-in">
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">My Profile</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Manage your placement profile</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="flex items-center justify-center gap-2 btn-ghost sm:w-auto">
            <Edit2 size={14} /> Edit Profile
          </button>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <button onClick={() => { setEditing(false); setForm({ ...user }); }} className="btn-ghost">Cancel</button>
            <button onClick={handleSave} className="flex items-center justify-center gap-2 btn-primary">
              <Save size={14} /> Save
            </button>
          </div>
        )}
      </div>

      {/* Avatar + basic */}
      <div className="card p-6 mb-4">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold flex-shrink-0"
            style={{ background: 'var(--brand-glow)', color: 'var(--brand-light)', border: '2px solid rgba(76,110,245,0.3)' }}>
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1">
            {editing ? (
              <input className="input-field text-lg font-bold mb-2" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            ) : (
              <h2 className="text-xl font-bold mb-1">{user?.name}</h2>
            )}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="badge-student">{user?.role}</span>
              {user?.branch && <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{user.branch} · Batch {user.year}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div className="card p-5">
          <h3 className="font-bold mb-4 flex items-center gap-2"><User size={15} style={{ color: 'var(--brand-light)' }} />Personal Info</h3>
          <div className="space-y-4">
            <div>
              <label className="label">Email</label>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <Mail size={13} />{user?.email}
              </div>
            </div>
            <div>
              <label className="label">Phone</label>
              {editing ? (
                <input className="input-field" value={form.phone || ''} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              ) : (
                <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <Phone size={13} />{user?.phone || 'Not provided'}
                </div>
              )}
            </div>
            <div>
              <label className="label">Bio</label>
              {editing ? (
                <textarea className="input-field resize-none" rows={3} value={form.bio || ''}
                  onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} />
              ) : (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.bio || 'No bio added.'}</p>
              )}
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-4 flex items-center gap-2"><GraduationCap size={15} style={{ color: 'var(--brand-light)' }} />Academic Info</h3>
          <div className="space-y-4">
            <div>
              <label className="label">Branch</label>
              {editing ? (
                <select className="input-field" value={form.branch || ''} onChange={e => setForm(f => ({ ...f, branch: e.target.value }))}>
                  {BRANCHES.map(b => <option key={b}>{b}</option>)}
                </select>
              ) : (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.branch}</p>
              )}
            </div>
            <div>
              <label className="label">CGPA</label>
              {editing ? (
                <input className="input-field" type="number" step="0.1" min="0" max="10"
                  value={form.cgpa || ''} onChange={e => setForm(f => ({ ...f, cgpa: parseFloat(e.target.value) }))} />
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <p className="text-2xl font-bold" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--brand-light)' }}>{user?.cgpa}</p>
                  <div className="flex-1 h-2 rounded-full" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full" style={{ width: (user?.cgpa / 10 * 100) + '%', background: 'var(--brand)' }} />
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>/10</span>
                </div>
              )}
            </div>
            <div>
              <label className="label">Passing Year</label>
              {editing ? (
                <input className="input-field" type="number" value={form.year || ''}
                  onChange={e => setForm(f => ({ ...f, year: parseInt(e.target.value) }))} />
              ) : (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.year}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="card p-5 mb-4">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Code size={15} style={{ color: 'var(--brand-light)' }} />Skills</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {(editing ? form.skills : user?.skills || []).map(s => (
            <span key={s} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium"
              style={{ background: 'rgba(76,110,245,0.1)', color: 'var(--brand-light)', border: '1px solid rgba(76,110,245,0.2)' }}>
              {s}
              {editing && <button onClick={() => removeSkill(s)}><X size={12} /></button>}
            </span>
          ))}
        </div>
        {editing && (
          <div className="flex flex-col gap-2 sm:flex-row">
            <input className="input-field flex-1" placeholder="Add a skill (e.g. React)" value={newSkill}
              onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSkill()} />
            <button onClick={addSkill} className="btn-primary px-3 sm:w-auto"><Plus size={14} /></button>
          </div>
        )}
      </div>

      {/* Projects */}
      <div className="card p-5 mb-4">
        <h3 className="font-bold mb-4 flex items-center gap-2"><BookOpen size={15} style={{ color: 'var(--brand-light)' }} />Projects</h3>
        <div className="space-y-2 mb-3">
          {(editing ? form.projects : user?.projects || []).map((p, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-primary)' }}>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>📁 {p}</p>
              {editing && <button onClick={() => removeProject(p)} style={{ color: 'var(--text-muted)' }}><X size={14} /></button>}
            </div>
          ))}
        </div>
        {editing && (
          <div className="flex flex-col gap-2 sm:flex-row">
            <input className="input-field flex-1" placeholder="Add project name" value={newProject}
              onChange={e => setNewProject(e.target.value)} onKeyDown={e => e.key === 'Enter' && addProject()} />
            <button onClick={addProject} className="btn-primary px-3 sm:w-auto"><Plus size={14} /></button>
          </div>
        )}
      </div>

      {/* Application history */}
      {user?.role === 'student' && (
        <div className="card p-5">
          <h3 className="font-bold mb-4">Application History ({apps.length})</h3>
          {apps.length === 0 ? <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No applications yet.</p> :
            <div className="space-y-2">
              {apps.map(a => (
                <div key={a.id} className="flex flex-col gap-3 p-3 rounded-lg sm:flex-row sm:items-center sm:justify-between" style={{ background: 'var(--bg-primary)' }}>
                  <div>
                    <p className="text-sm font-medium">{a.jobTitle}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{a.company} · {a.appliedDate}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                    style={{ background: a.status === 'Shortlisted' ? 'rgba(18,184,134,0.15)' : a.status === 'Rejected' ? 'rgba(250,82,82,0.15)' : 'rgba(21,170,191,0.15)',
                      color: a.status === 'Shortlisted' ? '#12b886' : a.status === 'Rejected' ? '#fa5252' : '#15aabf' }}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>}
        </div>
      )}
    </div>
  );
}
