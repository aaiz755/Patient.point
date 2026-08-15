import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { QueryProvider } from '@/context/QueryProvider';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AppShell } from '@/components/AppShell';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ClinicsPage } from '@/pages/ClinicsPage';
import { DevicesPage } from '@/pages/DevicesPage';
import { AdvertisersPage } from '@/pages/AdvertisersPage';
import { MediaPage } from '@/pages/MediaPage';
import { CampaignsPage } from '@/pages/CampaignsPage';
import { SchedulesPage } from '@/pages/SchedulesPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { UsersPage } from '@/pages/UsersPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { PlayerApp } from '@/pages/PlayerApp';

export default function App() {
  return (
    <ThemeProvider>
      <QueryProvider>
        <ToastProvider>
          <AuthProvider>
            <HashRouter>
              <Routes>
                <Route path="/player" element={<PlayerApp />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <DashboardPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/clinics"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <ClinicsPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/devices"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <DevicesPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/advertisers"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <AdvertisersPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/media"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <MediaPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/campaigns"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <CampaignsPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/schedules"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <SchedulesPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/reports"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <ReportsPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/users"
                  element={
                    <ProtectedRoute roles={['admin']}>
                      <AppShell>
                        <UsersPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <AppShell>
                        <SettingsPage />
                      </AppShell>
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </HashRouter>
          </AuthProvider>
        </ToastProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
