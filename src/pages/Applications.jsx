import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateStatus, bulkUpdateStatus } from '../redux/slices/applicationSlice';
import { addNotification } from '../redux/slices/notificationSlice';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { CheckSquare, Square, Filter, Calendar, Building } from 'lucide-react';

export default function Applications() {
  const { user } = useSelector(s => s.auth);
  const applications = useSelector(s => s.applications.applications);
  const dispatch = useDispatch();
  const [selected, setSelected] = useState([]);
  const [filterStatus, setFilterStatus] = useState('');

  const isAdmin = user?.role === 'admin';
  const isRecruiter = user?.role === 'recruiter';
  const jobs = useSelector(s => s.jobs.jobs);
  const myJobIds = jobs.filter(j => j.postedBy === user?.id).map(j => j.id);

  let apps = isAdmin ? applications
    : isRecruiter ? applications.filter(a => myJobIds.includes(a.jobId))
    : applications.filter(a => a.studentId === user?.id);

  if (filterStatus) apps = apps.filter(a => a.status === filterStatus);

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  const toggleAll = () => setSelected(selected.length === apps.length ? [] : apps.map(a => a.id));

  const handleStatusChange = (id, status) => {
    dispatch(updateStatus({ id, status }));
    dispatch(addNotification({ title: 'Status Updated', message: `Application status changed to ${status}` }));
  };

  const handleBulkUpdate = (status) => {
    dispatch(bulkUpdateStatus({ ids: selected, status }));
    dispatch(addNotification({ title: 'Bulk Update', message: `${selected.length} applications marked as ${status}` }));
    setSelected([]);
  };

  const canEdit = isAdmin || isRecruiter;


  return (
    <div className="animate-fade-in">
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">
            {isAdmin ? 'All Applications' : isRecruiter ? 'Applicants' : 'My Applications'}
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{apps.length} total</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="input-field w-36 text-xs" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option>Applied</option>
            <option>Shortlisted</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      {/* Bulk actions */}
      {canEdit && selected.length > 0 && (
        <div className="card p-3 mb-4 flex flex-col gap-3 sm:flex-row sm:items-center animate-fade-in"
          style={{ borderColor: 'var(--brand)', background: 'var(--brand-glow)' }}>
          <span className="text-sm font-medium">{selected.length} selected</span>
          <div className="flex flex-wrap gap-2 sm:ml-auto">
            {['Shortlisted', 'Rejected', 'Applied'].map(s => (
              <button key={s} onClick={() => handleBulkUpdate(s)}
                className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                style={{ background: s === 'Shortlisted' ? 'rgba(18,184,134,0.2)' : s === 'Rejected' ? 'rgba(250,82,82,0.2)' : 'rgba(21,170,191,0.2)',
                  color: s === 'Shortlisted' ? '#12b886' : s === 'Rejected' ? '#fa5252' : '#15aabf' }}>
                Mark {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {apps.length === 0 ? (
        <EmptyState icon="📄" title="No applications yet" message={user?.role === 'student' ? "Browse jobs and apply to get started!" : "No applications received yet."} />
      ) : (
        <div className="card overflow-hidden">
          {/* Rows */}
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {apps.map(app => (
              <div key={app.id} className="flex flex-col gap-3 px-4 py-4 transition-all sm:flex-row sm:items-center sm:gap-4 sm:px-5 hover:bg-opacity-50"
                style={{ background: selected.includes(app.id) ? 'rgba(76,110,245,0.05)' : 'transparent' }}>
                {canEdit && (
                  <button onClick={() => toggleSelect(app.id)}
                    className="self-start sm:self-auto"
                    style={{ color: selected.includes(app.id) ? 'var(--brand-light)' : 'var(--text-muted)' }}>
                    {selected.includes(app.id) ? <CheckSquare size={15} /> : <Square size={15} />}
                  </button>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {isAdmin || isRecruiter ? app.studentName : app.jobTitle}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {isAdmin || isRecruiter ? `${app.branch} · CGPA ${app.cgpa}` : app.company}
                  </p>
                </div>
                <div className="sm:w-32">
                  <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                    {isAdmin || isRecruiter ? app.jobTitle : app.company}
                  </p>
                </div>
                <div className="sm:w-24">
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{app.appliedDate}</p>
                </div>
                <div className="sm:w-28">
                  <StatusBadge status={app.status} />
                </div>
                {canEdit && (
                  <div className="w-full sm:w-28">
                    <select value={app.status} onChange={e => handleStatusChange(app.id, e.target.value)}
                      className="text-xs rounded-lg px-2 py-1.5 outline-none transition-all w-full"
                      style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                      <option>Applied</option>
                      <option>Shortlisted</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
