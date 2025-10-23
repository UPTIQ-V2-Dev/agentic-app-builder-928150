import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { DashboardPage } from '@/pages/DashboardPage';
import { renderWithProviders } from '@/test-utils';
import { server } from '@/__tests__/mocks/server';
import { http, HttpResponse } from 'msw';

describe('DashboardPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the dashboard header correctly', () => {
        renderWithProviders(<DashboardPage />);

        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Overview of your submission queue and team performance')).toBeInTheDocument();
    });

    it('displays all metric widgets with loading states initially', () => {
        renderWithProviders(<DashboardPage />);

        // Should show skeleton loading states initially
        const skeletons = document.querySelectorAll('.animate-pulse');
        expect(skeletons.length).toBeGreaterThan(0);
    });

    it('loads and displays dashboard metrics', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('My Queue')).toBeInTheDocument();
        });

        // Check for metric widgets
        expect(screen.getByText('Overdue Items')).toBeInTheDocument();
        expect(screen.getByText('Quoted Today')).toBeInTheDocument();
        expect(screen.getByText('Avg TAT (days)')).toBeInTheDocument();
        expect(screen.getByText('SLA Compliance')).toBeInTheDocument();
    });

    it('displays metric values correctly', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('24')).toBeInTheDocument(); // My Queue count
        });

        expect(screen.getByText('3')).toBeInTheDocument(); // Overdue count
        expect(screen.getByText('8')).toBeInTheDocument(); // Quoted today
        expect(screen.getByText('5.2')).toBeInTheDocument(); // Avg TAT
        expect(screen.getByText('92.5%')).toBeInTheDocument(); // SLA compliance
    });

    it('shows change indicators for metrics', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('+12% from last week')).toBeInTheDocument();
        });

        expect(screen.getByText('-25% from yesterday')).toBeInTheDocument();
        expect(screen.getByText('+8% from yesterday')).toBeInTheDocument();
        expect(screen.getByText('-15% from last month')).toBeInTheDocument();
        expect(screen.getByText('+3% from last month')).toBeInTheDocument();
    });

    it('renders My Queue component', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Acme Manufacturing Corp')).toBeInTheDocument();
        });

        expect(screen.getByText('SUB-2024-001')).toBeInTheDocument();
        expect(screen.getByText('View All')).toBeInTheDocument();
    });

    it('renders Risk Heatmap component', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Risk & Appetite')).toBeInTheDocument();
        });

        // Should show heatmap data
        expect(screen.getByText('45')).toBeInTheDocument(); // Green count
        expect(screen.getByText('28')).toBeInTheDocument(); // Amber count
        expect(screen.getByText('12')).toBeInTheDocument(); // Red count
    });

    it('renders Aging Funnel component', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Aging Funnel')).toBeInTheDocument();
        });

        // Check for funnel stages
        expect(screen.getByText('New')).toBeInTheDocument();
        expect(screen.getByText('In Review')).toBeInTheDocument();
        expect(screen.getByText('RFI Sent')).toBeInTheDocument();
        expect(screen.getByText('Awaiting Approval')).toBeInTheDocument();
        expect(screen.getByText('Quoted')).toBeInTheDocument();
    });

    it('renders Exception Radar component', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Exception Radar')).toBeInTheDocument();
        });

        // Check for exception types
        expect(screen.getByText('High TIV')).toBeInTheDocument();
        expect(screen.getByText('Missing COPE')).toBeInTheDocument();
        expect(screen.getByText('CAT Zone')).toBeInTheDocument();
    });

    it('renders Utilization Metrics component', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Team Utilization')).toBeInTheDocument();
        });

        // Check for team members
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
        expect(screen.getByText('Mike Johnson')).toBeInTheDocument();
    });

    it('handles API errors gracefully', async () => {
        server.use(
            http.get('/api/dashboard/metrics', () => {
                return HttpResponse.json({ error: 'Server error' }, { status: 500 });
            })
        );

        renderWithProviders(<DashboardPage />);

        // Should continue to show other components even if metrics fail
        await waitFor(() => {
            expect(screen.getByText('Dashboard')).toBeInTheDocument();
        });

        // My Queue should still load (separate API call)
        expect(screen.getByText('Acme Manufacturing Corp')).toBeInTheDocument();
    });

    it('maintains responsive layout structure', () => {
        renderWithProviders(<DashboardPage />);

        // Check for main layout classes
        const mainContainer = screen.getByText('Dashboard').closest('div');
        expect(mainContainer).toHaveClass('space-y-6', 'p-6');

        // Check for grid layouts
        const grids = document.querySelectorAll('.grid');
        expect(grids.length).toBeGreaterThan(0);
    });

    it('displays correct page structure with all sections', async () => {
        renderWithProviders(<DashboardPage />);

        // Header section
        expect(screen.getByText('Dashboard')).toBeInTheDocument();

        // Metrics overview should be first
        await waitFor(() => {
            expect(screen.getByText('My Queue')).toBeInTheDocument();
        });

        // Main dashboard grid should follow
        expect(screen.getAllByText('My Queue')).toHaveLength(2); // Header and widget
        expect(screen.getByText('Risk & Appetite')).toBeInTheDocument();
        expect(screen.getByText('Aging Funnel')).toBeInTheDocument();

        // Bottom section
        expect(screen.getByText('Exception Radar')).toBeInTheDocument();
        expect(screen.getByText('Team Utilization')).toBeInTheDocument();
    });
});
