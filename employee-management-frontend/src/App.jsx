import { useEffect, useMemo, useState } from 'react';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8181').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    credentials: 'include',
    ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) },
  });
  const body = await response.text();
  if (!response.ok) throw new Error(body || `Request failed (${response.status})`);
  if (!body) return null;
  try { return JSON.parse(body); } catch { return body; }
}

function Brand() { return <div className="brand"><div className="brand-mark">P</div><div><b>PeopleDesk</b><small>EMPLOYEE MANAGEMENT</small></div></div>; }

function Auth({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'register') {
        await request('/register', { method: 'POST', body: JSON.stringify(form) });
        setMode('login'); setError('Account created. Please sign in with your new credentials.');
      } else {
        await request('/login', { method: 'POST', body: JSON.stringify({ username: form.username, password: form.password }) });
        onLogin(form.username);
      }
    } catch (err) { setError(err.message || 'Unable to connect. Check whether the backend is running.'); }
    finally { setBusy(false); }
  }
  return <main className="auth-shell"><div className="auth-art"><Brand/><div className="art-copy"><span className="eyebrow">ONE WORKSPACE. EVERYONE CONNECTED.</span><h1>Great teams<br/>start with <em>great people.</em></h1><p>Keep your employee information organised, accessible and up to date.</p><div className="art-stats"><div><b>01</b><span>People first</span></div><div><b>02</b><span>Simple workflows</span></div><div><b>03</b><span>Clear insights</span></div></div></div><div className="art-footer">PEOPLEDESK · PEOPLE OPERATIONS</div></div>
    <section className="auth-panel"><div className="auth-card"><div className="mobile-brand"><Brand/></div><span className="eyebrow">WELCOME TO PEOPLEDESK</span><h2>{mode === 'login' ? 'Sign in to your account' : 'Create your account'}</h2><p className="muted">{mode === 'login' ? 'Enter your details to access your workspace.' : 'Register to start managing your employees.'}</p>
      <form onSubmit={submit} className="form-stack">
        {mode === 'register' && <div className="two-fields"><label>First name<input name="firstName" value={form.firstName} onChange={change} required placeholder="First name"/></label><label>Last name<input name="lastName" value={form.lastName} onChange={change} required placeholder="Last name"/></label></div>}
        <label>Username<input name="username" value={form.username} onChange={change} required autoComplete="username" placeholder="Enter username"/></label>
        <label>Password<input name="password" type="password" value={form.password} onChange={change} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="Enter password"/></label>
        {error && <div className={error.startsWith('Account created') ? 'notice success' : 'notice'}>{error}</div>}
        <button className="primary-btn" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'} <span>→</span></button>
      </form><div className="switch-auth">{mode === 'login' ? "Don't have an account?" : 'Already registered?'} <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}> {mode === 'login' ? 'Create account' : 'Sign in'}</button></div><p className="secure-note">Protected workspace · Secure sign in</p></div></section></main>;
}

function EmployeeModal({ employee, onClose, onSave }) {
  const [form, setForm] = useState({ name: employee?.name || '', department: employee?.department || '', salary: employee?.salary ?? '' });
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  async function submit(e) { e.preventDefault(); setBusy(true); setError(''); try { await onSave({ ...(employee ? { id: employee.id } : {}), name: form.name.trim(), department: form.department.trim(), salary: Number(form.salary) }); onClose(); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section className="modal"><div className="modal-head"><div><span className="eyebrow">EMPLOYEE DETAILS</span><h3>{employee ? 'Edit employee' : 'Add new employee'}</h3></div><button className="icon-btn" onClick={onClose}>✕</button></div><form onSubmit={submit} className="form-stack"><label>Full name<input autoFocus value={form.name} onChange={e => setForm({...form,name:e.target.value})} required placeholder="e.g. Aisha Sharma"/></label><label>Department<input value={form.department} onChange={e => setForm({...form,department:e.target.value})} required placeholder="e.g. Human Resources"/></label><label>Monthly salary (₹)<input type="number" min="0" step="0.01" value={form.salary} onChange={e => setForm({...form,salary:e.target.value})} required placeholder="e.g. 35000"/></label>{error && <div className="notice">{error}</div>}<div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn" disabled={busy}>{busy ? 'Saving…' : employee ? 'Save changes' : 'Add employee'}</button></div></form></section></div>;
}

function Dashboard({ username, onLogout }) {
  const [employees, setEmployees] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const [search, setSearch] = useState(''); const [department, setDepartment] = useState('All departments'); const [modal, setModal] = useState(null); const [toast, setToast] = useState('');
  async function loadEmployees() { setLoading(true); setError(''); try { const data = await request('/getAllEmps'); setEmployees(Array.isArray(data) ? data : []); } catch (err) { setError(`${err.message}. Your login session may have expired. Please sign in again.`); } finally { setLoading(false); } }
  useEffect(() => { loadEmployees(); }, []);
  const departments = useMemo(() => ['All departments', ...new Set(employees.map(e => e.department).filter(Boolean))], [employees]);
  const filtered = employees.filter(e => `${e.name} ${e.department} ${e.id}`.toLowerCase().includes(search.toLowerCase()) && (department === 'All departments' || e.department === department));
  const totalSalary = employees.reduce((sum, e) => sum + (Number(e.salary) || 0), 0);
  async function saveEmployee(data) { if (data.id) await request('/updateEmp', { method: 'PUT', body: JSON.stringify(data) }); else await request('/addEmployee', { method: 'POST', body: JSON.stringify(data) }); await loadEmployees(); setToast(data.id ? 'Employee updated successfully.' : 'Employee added successfully.'); }
  async function deleteEmployee(emp) { if (!window.confirm(`Delete ${emp.name}? This action cannot be undone.`)) return; try { await request(`/deleteEmp/${emp.id}`, { method: 'DELETE' }); await loadEmployees(); setToast('Employee deleted.'); } catch (err) { setError(err.message); } }
  return <div className="app-layout"><aside className="sidebar"><Brand/><div className="side-label">WORKSPACE</div><div className="nav-item active"><span>▦</span> Overview</div><div className="nav-item"><span>♙</span> Employees</div><div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><b>People, made simple.</b><p>Manage your team from one place.</p></div><button className="logout-btn" onClick={onLogout}>↪ <span>Sign out</span></button></div></aside>
    <main className="main-area"><header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="profile"><div className="avatar">{(username || 'U').slice(0,1).toUpperCase()}</div><div><b>{username}</b><small>Administrator</small></div></div></header>
      <div className="content"><div className="page-heading"><div><span className="eyebrow">PEOPLE OVERVIEW</span><h1>Good day, {username} <span>✦</span></h1><p className="muted">Here’s what’s happening with your team today.</p></div><button className="primary-btn add-top" onClick={() => setModal({ type: 'add' })}>＋ Add employee</button></div>
      {error && <div className="notice">{error}</div>}{toast && <div className="notice success dismiss" onClick={() => setToast('')}>{toast} <b>×</b></div>}
      <div className="stats-grid"><div className="stat-card"><div className="stat-top"><span>Total employees</span><span className="stat-icon violet">♙</span></div><strong>{employees.length}</strong><small>People in your organisation</small></div><div className="stat-card"><div className="stat-top"><span>Departments</span><span className="stat-icon blue">▤</span></div><strong>{Math.max(0, departments.length - 1)}</strong><small>Distinct departments</small></div><div className="stat-card"><div className="stat-top"><span>Monthly payroll</span><span className="stat-icon green">₹</span></div><strong>{totalSalary.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}</strong><small>Combined listed salaries</small></div></div>
      <section className="directory-card"><div className="directory-heading"><div><h2>Employee directory</h2><p className="muted">Manage your employee records in one place.</p></div><span className="count-pill">{filtered.length} RECORDS</span></div><div className="filters"><div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, department or ID…"/></div><select value={department} onChange={e => setDepartment(e.target.value)}>{departments.map(d => <option key={d}>{d}</option>)}</select><button className="refresh-btn" onClick={loadEmployees} title="Refresh">↻</button></div>
      {loading ? <div className="empty-state"><div className="loader"/>Loading employees…</div> : filtered.length === 0 ? <div className="empty-state"><div className="empty-icon">♙</div><b>{employees.length ? 'No matching employees' : 'No employees added yet'}</b><p>{employees.length ? 'Try changing your search or department filter.' : 'Add your first employee to get started.'}</p>{!employees.length && <button className="primary-btn" onClick={() => setModal({type:'add'})}>＋ Add first employee</button>}</div> : <div className="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>EMPLOYEE ID</th><th>DEPARTMENT</th><th>MONTHLY SALARY</th><th className="actions-col">ACTIONS</th></tr></thead><tbody>{filtered.map(emp => <tr key={emp.id}><td><div className="employee-cell"><div className="employee-avatar">{(emp.name || '?').slice(0,1).toUpperCase()}</div><b>{emp.name}</b></div></td><td><span className="id-text">EMP-{String(emp.id).padStart(3,'0')}</span></td><td><span className="department-tag">{emp.department}</span></td><td className="salary">{Number(emp.salary || 0).toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2})}</td><td><div className="row-actions"><button onClick={() => setModal({type:'edit',employee:emp})} title="Edit employee">✎</button><button className="delete-action" onClick={() => deleteEmployee(emp)} title="Delete employee">⌫</button></div></td></tr>)}</tbody></table></div>}
      </section><footer className="footer">PEOPLEDESK <span>·</span> EMPLOYEE MANAGEMENT SYSTEM <span className="footer-right">Built with React + Spring Boot + MySQL</span></footer></div>
    </main>{modal && <EmployeeModal employee={modal.employee} onClose={() => setModal(null)} onSave={saveEmployee}/>}</div>;
}

export default function App() {
  const [user, setUser] = useState('');
  return user ? <Dashboard username={user} onLogout={() => setUser('')}/> : <Auth onLogin={setUser}/>;
}
