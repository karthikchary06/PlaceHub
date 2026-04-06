import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addJob } from '../redux/slices/jobSlice';
import { addNotification } from '../redux/slices/notificationSlice';
import { Plus, X, Briefcase, Users } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

const BRANCHES = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'MATH'];
const BLANK = { title: '', company: '', location: '', type: 'Full-time', salary: '', minCGPA: '', branches: [], passingYear: 2025, skills: [], description: '', openings: '' };

export default function RecruiterPanel() {
  const { user } = useSelector(s => s.auth);
  const allJobs = useSelector(s => s.jobs.jobs);
  const applications = useSelector(s => s.applications.applications);
  const jobs = allJobs.filter(j => j.postedBy === user?.id);
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...BLANK, company: user?.company || '' });
  const [skillInput, setSkillInput] = useState('');
  const [activeJob, setActiveJob] = useState(null);

  const applicantsForJob = (jobId) => applications.filter(a => a.jobId === jobId);

  const toggleBranch = (b) => setForm(f => ({
    ...f, branches: f.branches.includes(b) ? f.branches.filter(x => x !== b) : [...f.branches, b]
  }));

  const addSkill = () => {
    if (skillInput.trim() && !form.skills.includes(skillInput.trim())) {
      setForm(f => ({ ...f, skills: [...f.skills, skillInput.trim()] }));
      setSkillInput('');
    }
  };

  const handlePost = () => {
    if (!form.title || !form.company || !form.minCGPA) return;
    dispatch(addJob({ ...form, id: 'j' + Date.now(), postedBy: user.id, postedDate: new Date().toISOString().split('T')[0], minCGPA: parseFloat(form.minCGPA), openings: parseInt(form.openings) || 1 }));
    dispatch(addNotification({ title: 'Job Posted!', message: `${form.title} at ${form.company} posted successfully.` }));
    setForm({ ...BLANK, company: user?.company || '' });
    setShowForm(false);
  };


  return (
    <div className="animate-fade-in">
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">Recruiter Panel</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{user?.company} · {jobs.length} jobs posted</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center justify-center gap-2 sm:w-auto">
          {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? 'Cancel' : 'Post Job'}
        </button>
      </div>

      {/* Post Job Form */}
      {showForm && (
        <div className="card p-6 mb-6 animate-fade-in">
          <h2 className="font-bold text-lg mb-5">Post New Job</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div><label className="label">Job Title *</label><input className="input-field" placeholder="e.g. Software Engineer" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
            <div><label className="label">Company *</label><input className="input-field" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} /></div>
            <div><label className="label">Location</label><input className="input-field" placeholder="City / Remote" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} /></div>
            <div><label className="label">Salary Package</label><input className="input-field" placeholder="e.g. 8-12 LPA" value={form.salary} onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} /></div>
            <div><label className="label">Min CGPA *</label><input className="input-field" type="number" step="0.5" min="0" max="10" placeholder="e.g. 7.5" value={form.minCGPA} onChange={e => setForm(f => ({ ...f, minCGPA: e.target.value }))} /></div>
            <div><label className="label">Openings</label><input className="input-field" type="number" placeholder="e.g. 5" value={form.openings} onChange={e => setForm(f => ({ ...f, openings: e.target.value }))} /></div>
            <div><label className="label">Passing Year</label><input className="input-field" type="number" value={form.passingYear} onChange={e => setForm(f => ({ ...f, passingYear: parseInt(e.target.value) }))} /></div>
            <div>
              <label className="label">Job Type</label>
              <select className="input-field" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                {['Full-time', 'Internship', 'Part-time', 'Contract'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="label">Description</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Describe the role..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>

          <div className="mb-4">
            <label className="label">Eligible Branches</label>
            <div className="flex flex-wrap gap-2">
              {BRANCHES.map(b => (
                <button key={b} onClick={() => toggleBranch(b)}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all border"
                  style={{ borderColor: form.branches.includes(b) ? 'var(--brand)' : 'var(--border)', background: form.branches.includes(b) ? 'var(--brand-glow)' : 'transparent', color: form.branches.includes(b) ? 'var(--brand-light)' : 'var(--text-muted)' }}>
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="label">Required Skills</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {form.skills.map(s => (
                <span key={s} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm"
                  style={{ background: 'rgba(76,110,245,0.1)', color: 'var(--brand-light)', border: '1px solid rgba(76,110,245,0.2)' }}>
                  {s}<button onClick={() => setForm(f => ({ ...f, skills: f.skills.filter(sk => sk !== s) }))}><X size={11} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input className="input-field flex-1" placeholder="Add skill..." value={skillInput}
                onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSkill()} />
              <button onClick={addSkill} className="btn-primary px-3"><Plus size={14} /></button>
            </div>
          </div>

          <button onClick={handlePost} className="btn-primary w-full px-6 py-2.5 sm:w-auto">Post Job</button>
        </div>
      )}

      {/* Jobs List */}
      {jobs.length === 0 ? (
        <EmptyState icon="💼" title="No jobs posted" message="Post your first job to start receiving applications." />
      ) : (
        <div className="space-y-4">
          {jobs.map(job => {
            const appl = applicantsForJob(job.id);
            const isActive = activeJob === job.id;
            return (
              <div key={job.id} className="card overflow-hidden">
                <div className="p-5 cursor-pointer" onClick={() => setActiveJob(isActive ? null : job.id)}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-bold text-base">{job.title}</h3>
                      <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{job.location} · {job.salary} · CGPA ≥ {job.minCGPA}</p>
                    </div>
                    <div className="flex items-center gap-3 sm:ml-4">
                      <span className="flex items-center gap-1 text-sm font-medium" style={{ color: 'var(--brand-light)' }}>
                        <Users size={14} />{appl.length}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-lg"
                        style={{ background: 'rgba(76,110,245,0.1)', color: 'var(--brand-light)', border: '1px solid rgba(76,110,245,0.2)' }}>
                        {job.type}
                      </span>
                    </div>
                  </div>
                </div>
                {isActive && appl.length > 0 && (
                  <div className="border-t px-5 pb-5" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-xs font-semibold uppercase tracking-wide mb-3 mt-4" style={{ color: 'var(--text-muted)' }}>Applicants</p>
                    <div className="space-y-2">
                      {appl.map(a => (
                        <div key={a.id} className="flex flex-col gap-2 p-3 rounded-lg sm:flex-row sm:items-center sm:justify-between" style={{ background: 'var(--bg-primary)' }}>
                          <div>
                            <p className="text-sm font-medium">{a.studentName}</p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.branch} · CGPA {a.cgpa}</p>
                          </div>
                          <StatusBadge status={a.status} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {isActive && appl.length === 0 && (
                  <div className="border-t px-5 pb-5" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-sm mt-4" style={{ color: 'var(--text-muted)' }}>No applications yet for this job.</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
