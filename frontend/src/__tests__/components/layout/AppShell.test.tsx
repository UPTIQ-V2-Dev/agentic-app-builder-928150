import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import { AppShell } from '@/components/layout/AppShell';
import { renderWithProviders } from '@/test-utils';
import { useUIStore } from '@/stores/useUIStore';

// Mock the mobile hook
vi.mock('@/hooks/use-mobile', () => ({
    useMobile: () => false
}));

describe('AppShell', () => {
    beforeEach(() => {
        // Reset UI store state
        useUIStore.setState({
            isSidebarCollapsed: false,
            isCoPilotCollapsed: false,
            isMobile: false,
            coPilotMode: 'ASK',
            currentPage: 'dashboard'
        });
    });

    it('renders the main layout structure', () => {
        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Should render TopBar
        expect(screen.getByText('Property & Casualty')).toBeInTheDocument();

        // Should render LeftNav
        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Submissions')).toBeInTheDocument();

        // Should render CoPilotRail
        expect(screen.getByText('AI Co-Pilot')).toBeInTheDocument();
    });

    it('applies correct layout classes when sidebar is collapsed', () => {
        useUIStore.setState({ isSidebarCollapsed: true });

        renderWithProviders(<AppShell />, { route: '/dashboard' });

        const mainContent = document.querySelector('main');
        expect(mainContent).toHaveClass('ml-16'); // Collapsed sidebar width
    });

    it('applies correct layout classes when sidebar is expanded', () => {
        useUIStore.setState({ isSidebarCollapsed: false });

        renderWithProviders(<AppShell />, { route: '/dashboard' });

        const mainContent = document.querySelector('main');
        expect(mainContent).toHaveClass('ml-64'); // Expanded sidebar width
    });

    it('adjusts layout when co-pilot is collapsed', () => {
        useUIStore.setState({ isCoPilotCollapsed: true });

        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Content should not have right margin when co-pilot is collapsed
        const pageContent = document.querySelector('.flex-1.overflow-auto');
        expect(pageContent).not.toHaveClass('mr-80');
    });

    it('adjusts layout when co-pilot is expanded', () => {
        useUIStore.setState({ isCoPilotCollapsed: false });

        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Content should have right margin when co-pilot is expanded
        const pageContent = document.querySelector('.flex-1.overflow-auto');
        expect(pageContent).toHaveClass('mr-80');
    });

    it('handles mobile layout correctly', () => {
        useUIStore.setState({ isMobile: true, isSidebarCollapsed: false });

        renderWithProviders(<AppShell />, { route: '/dashboard' });

        const mainContent = document.querySelector('main');
        // On mobile, sidebar behavior is different - no ml- classes applied
        expect(mainContent).not.toHaveClass('ml-64');
        expect(mainContent).not.toHaveClass('ml-16');
    });

    it('renders outlet for nested routes', () => {
        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Should render the dashboard content (from the route)
        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Overview of your submission queue and team performance')).toBeInTheDocument();
    });

    it('applies theme provider wrapper', () => {
        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Should have the main app container
        const appContainer = document.querySelector('.h-screen.w-screen.flex.flex-col.bg-background');
        expect(appContainer).toBeInTheDocument();
    });

    it('maintains proper flex layout structure', () => {
        renderWithProviders(<AppShell />, { route: '/dashboard' });

        // Check for proper flex structure
        const topBar = document.querySelector('header');
        expect(topBar).toHaveClass('h-16');

        const mainContainer = document.querySelector('.flex-1.flex.overflow-hidden');
        expect(mainContainer).toBeInTheDocument();

        const mainContent = document.querySelector('main');
        expect(mainContent).toHaveClass('flex-1', 'flex', 'flex-col', 'overflow-hidden');
    });

    it('handles route navigation correctly', () => {
        renderWithProviders(<AppShell />, { route: '/submissions' });

        // Should render the coming soon page for submissions
        expect(screen.getByText('Submissions')).toBeInTheDocument();
        expect(screen.getByText(/under development/)).toBeInTheDocument();
    });
});
