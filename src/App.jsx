import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  AppBar, Button, Container, CssBaseline, Stack, Tab, Tabs, Toolbar, Typography,
} from '@mui/material';
import { usersEntity, employeesEntity, workoutsEntity } from './store';
import { EntitySection } from './components/EntitySection';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { buildMUITheme } from './theme';
import './App.css';
import { ThemeProvider } from '@mui/material/styles';

const ALLOWED_ACCOUNTS = [
  { email: 'admin@fitness.com', password: '123' },
  { email: 'nastya@gmail.com', password: 'qwerty' },
];


function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const account = ALLOWED_ACCOUNTS.find(
      (acc) => acc.email === email && acc.password === password
    );
    if (account) {
      onLogin(account);
      navigate('/workspace');
    } else {
      alert('Неверный Email или Пароль!');
    }
  };

  return (
    <div className="login-card-container">
      <div className="login-card">
        <h1>Welcome</h1>
        <p className="subtitle">Login to get started!</p>
        <form onSubmit={handleLoginSubmit}>
          <div className="login-input-group">
            <input type="email" placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="login-input-group">
            <input type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-login">Login</button>
        </form>
      </div>
      <div className="login-footer">
        First time here? <span className="pink-link">Create your account.</span>
      </div>
    </div>
  );
}


function WorkspacePage({ currentUser, onLogout }) {
  const [tab, setTab] = useState(0);

  const users = useSelector(usersEntity.selectors.selectItems);
  const employees = useSelector(employeesEntity.selectors.selectItems);
  const workouts = useSelector(workoutsEntity.selectors.selectItems);

  const sections = [
    {
      label: `Users (${users.length})`,
      title: 'Fitnessclub users',
      entity: usersEntity,
      addLabel: 'Add User',
      saveLabel: 'Save User',
      fields: [
        { name: 'firstName', label: 'FirstName' },
        { name: 'lastName', label: 'LastName' },
        { name: 'email', label: 'Email', type: 'email' },
      ],
    },
    {
      label: `Employees (${employees.length})`,
      title: 'Fitnessclub employees (TanStack Table)',
      entity: employeesEntity,
      addLabel: 'Add Employee',
      saveLabel: 'Save Employee',
      useLibraryTable: true,
      fields: [
        { name: 'firstName', label: 'FirstName' },
        { name: 'lastName', label: 'LastName' },
        { name: 'position', label: 'Position' },
      ],
    },
    {
      label: `Workouts (${workouts.length})`,
      title: 'Fitnessclub workouts',
      entity: workoutsEntity,
      addLabel: 'Add Workout',
      saveLabel: 'Save Workout',
      fields: [
        { name: 'title', label: 'Title' },
        { name: 'hall', label: 'Hall' },
        { name: 'time', label: 'Time' },
      ],
    },
  ];

  const active = sections[tab];

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>🏋️ Fitness Club</Typography>
          <ThemeSwitcher />
          <Typography sx={{ ml: 3, opacity: 0.9 }}>
            {currentUser?.email}
          </Typography>
          <Button color="inherit" onClick={onLogout}>Выйти 🚪</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          {sections.map((s, i) => <Tab key={i} label={s.label} />)}
        </Tabs>

        <EntitySection
          title={active.title}
          entity={active.entity}
          fields={active.fields}
          addLabel={active.addLabel}
          saveLabel={active.saveLabel}
          useLibraryTable={active.useLibraryTable}
        />
      </Container>
    </>
  );
}

function App() {
  const { mode, palette } = useSelector((s) => s.theme);
  const [currentUser, setCurrentUser] = useState(null);
  const theme = buildMUITheme(mode, palette);

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={setCurrentUser} />} />
          <Route
            path="/workspace"
            element={
              currentUser ? (
                <WorkspacePage currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;