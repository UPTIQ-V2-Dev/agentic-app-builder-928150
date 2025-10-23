import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardPage } from '@/pages/DashboardPage';
import { ComingSoonPage } from '@/pages/ComingSoonPage';

export const App = () => {
    return (
        <ThemeProvider
            attribute='class'
            defaultTheme='light'
            enableSystem
        >
            <Routes>
                <Route
                    path='/'
                    element={<AppShell />}
                >
                    <Route
                        index
                        element={
                            <Navigate
                                to='/dashboard'
                                replace
                            />
                        }
                    />
                    <Route
                        path='dashboard'
                        element={<DashboardPage />}
                    />
                    <Route
                        path='submissions'
                        element={
                            <ComingSoonPage
                                title='Submissions'
                                description='Manage and triage insurance submissions with advanced filtering and bulk operations.'
                            />
                        }
                    />
                    <Route
                        path='workspace'
                        element={
                            <ComingSoonPage
                                title='Workspace'
                                description='Detailed submission workspace with document review, data entry, and risk assessment tools.'
                            />
                        }
                    />
                    <Route
                        path='workspace/:id'
                        element={
                            <ComingSoonPage
                                title='Submission Workspace'
                                description='Comprehensive submission review workspace with AI-powered insights.'
                            />
                        }
                    />
                    <Route
                        path='approvals'
                        element={
                            <ComingSoonPage
                                title='Approvals'
                                description='Review and process approval requests for exceptions and referrals.'
                            />
                        }
                    />
                    <Route
                        path='templates'
                        element={
                            <ComingSoonPage
                                title='Templates'
                                description='Manage email templates, RFI forms, and coverage clause libraries.'
                            />
                        }
                    />
                    <Route
                        path='analytics'
                        element={
                            <ComingSoonPage
                                title='Analytics'
                                description='Analyze underwriting performance, TAT metrics, and premium leakage trends.'
                            />
                        }
                    />
                    <Route
                        path='admin'
                        element={
                            <ComingSoonPage
                                title='Admin'
                                description='Configure business rules, appetite settings, and workflow SLAs.'
                            />
                        }
                    />
                </Route>
            </Routes>
        </ThemeProvider>
    );
};
