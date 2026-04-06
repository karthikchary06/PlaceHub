import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Briefcase, FileText, CheckCircle, Users, TrendingUp, ArrowRight, Clock, Zap } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { getMatchDetails } from '../helpers/smartMatch';

export default function Dashboard() {
  const { user } = useSelector(s => s.auth);
  const jobs = useSelector(s => s.jobs.jobs);
  const applications = useSelector(s => s.applications.applications);
  const navigate = useNavigate();

  const myApps = applications.filter(a => a.studentId === user?.id);
  const allApps = applications;

  const StatCard = ({ icon: Icon, label, value, color, sub }) => (
    <div className="stat-card flex items-start gap-3 sm:gap-4">
      <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: color + '20' }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div>
        <p className="text-xl font-bold sm:text-2xl" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)' }}>{value}</p>
        <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-secondary)' }}>{label}</p>
        {sub && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
    </div>
  );

  if (user?.role === 'student') {
    const shortlisted = myApps.filter(a => a.status === 'Shortlisted').length;
    const topMatches = jobs.slice(0, 3).map(j => ({ ...j, match: getMatchDetails(user, j) }))
      .sort((a, b) => b.match.percent - a.match.percent);

    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold mb-1">Hello, {user.name.split(' ')[0]} 👋</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Here's your placement overview</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Briefcase} label="Jobs Available" value={jobs.length} color="#4c6ef5" />
          <StatCard icon={FileText} label="Applications" value={myApps.length} color="#15aabf" />
          <StatCard icon={CheckCircle} label="Shortlisted" value={shortlisted} color="#12b886" />
          <StatCard icon={TrendingUp} label="CGPA" value={user.cgpa} color="#f59f00" sub={user.branch} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {/* Top Matches */}
          <div className="card p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="flex items-center gap-2 font-bold text-sm sm:text-base">
                <Zap size={16} style={{ color: 'var(--brand-light)' }} /> Top Job Matches
              </h3>
              <button onClick={() => navigate('/jobs')} className="flex items-center flex-shrink-0 gap-1 text-xs"
                style={{ color: 'var(--brand-light)' }}>
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-3">
              {topMatches.map(j => (
                <div key={j.id} className="flex items-center justify-between gap-3 p-3 rounded-lg"
                  style={{ background: 'var(--bg-primary)' }}>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{j.title}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{j.company} · {j.salary}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                    <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                      <div className="h-full rounded-full transition-all"
                        style={{ width: j.match.percent + '%', background: j.match.percent >= 75 ? '#12b886' : j.match.percent >= 50 ? '#f59f00' : '#fa5252' }} />
                    </div>
                    <span className="text-xs font-bold w-8 text-right"
                      style={{ color: j.match.percent >= 75 ? '#12b886' : j.match.percent >= 50 ? '#f59f00' : '#fa5252' }}>
                      {j.match.percent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="card p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="flex items-center gap-2 font-bold text-sm sm:text-base">
                <Clock size={16} style={{ color: 'var(--brand-light)' }} /> Recent Applications
              </h3>
              <button onClick={() => navigate('/applications')} className="flex items-center flex-shrink-0 gap-1 text-xs"
                style={{ color: 'var(--brand-light)' }}>
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-3">
              {myApps.length === 0 ? (
                <p className="text-sm text-center py-6" style={{ color: 'var(--text-muted)' }}>No applications yet. <button onClick={() => navigate('/jobs')} style={{ color: 'var(--brand-light)' }}>Browse jobs →</button></p>
              ) : myApps.slice(0, 4).map(a => (
                <div key={a.id} className="flex items-center justify-between gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-primary)' }}>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{a.jobTitle}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.company}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="card p-5">
          <h3 className="font-bold mb-4">Your Skills</h3>
          <div className="flex flex-wrap gap-2">
            {(user.skills || []).map(s => (
              <span key={s} className="px-3 py-1.5 rounded-lg text-sm font-medium"
                style={{ background: 'rgba(76,110,245,0.1)', color: 'var(--brand-light)', border: '1px solid rgba(76,110,245,0.2)' }}>
                {s}
              </span>
            ))}
            <button onClick={() => navigate('/profile')} className="px-3 py-1.5 rounded-lg text-sm font-medium border border-dashed transition-all"
              style={{ borderColor: 'var(--border-light)', color: 'var(--text-muted)' }}>
              + Add Skill
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (user?.role === 'recruiter') {
    const myJobs = jobs.filter(j => j.postedBy === user.id);
    const myApplicants = allApps.filter(a => myJobs.some(j => j.id === a.jobId));
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold mb-1">Recruiter Dashboard</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{user.company}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard icon={Briefcase} label="Jobs Posted" value={myJobs.length} color="#4c6ef5" />
          <StatCard icon={Users} label="Total Applicants" value={myApplicants.length} color="#12b886" />
          <StatCard icon={CheckCircle} label="Shortlisted" value={myApplicants.filter(a => a.status === 'Shortlisted').length} color="#f59f00" />
        </div>
        <div className="card p-5">
          <h3 className="font-bold mb-4">Recent Applicants</h3>
          {myApplicants.length === 0 ? <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No applicants yet.</p> :
            <div className="space-y-3">
              {myApplicants.slice(0, 5).map(a => (
                <div key={a.id} className="flex items-center justify-between gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-primary)' }}>
                  <div>
                    <p className="text-sm font-semibold">{a.studentName}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.jobTitle} · CGPA {a.cgpa}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>}
        </div>
      </div>
    );
  }

  // Admin
  const shortlisted = allApps.filter(a => a.status === 'Shortlisted').length;
  const students = [{ id: 'u1' }, { id: 'u2' }, { id: 'u5' }];
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">Admin Dashboard</h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Training & Placement Office Overview</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total Students" value={students.length} color="#4c6ef5" />
        <StatCard icon={Briefcase} label="Total Jobs" value={jobs.length} color="#15aabf" />
        <StatCard icon={FileText} label="Applications" value={allApps.length} color="#f59f00" />
        <StatCard icon={CheckCircle} label="Shortlisted" value={shortlisted} color="#12b886" />
      </div>
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">All Applications</h3>
          <button onClick={() => navigate('/applications')} className="text-xs" style={{ color: 'var(--brand-light)' }}>View all →</button>
        </div>
        <div className="space-y-3">
          {allApps.slice(0, 5).map(a => (
            <div key={a.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-primary)' }}>
              <div>
                <p className="text-sm font-semibold">{a.studentName}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.jobTitle} @ {a.company}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
