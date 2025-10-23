import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { MyQueue } from '@/components/dashboard/MyQueue';
import { renderWithProviders, mockSubmission } from '@/test-utils';
import { server } from '@/__tests__/mocks/server';
import { http, HttpResponse } from 'msw';

describe('MyQueue', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading skeletons initially', () => {
        renderWithProviders(<MyQueue />);

        expect(screen.getByText('My Queue')).toBeInTheDocument();
        // Check for loading skeletons (div elements with specific classes are created by Skeleton component)
        expect(document.querySelector('.animate-pulse')).toBeInTheDocument();
    });

    it('displays submissions after loading', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('Acme Manufacturing Corp')).toBeInTheDocument();
        });

        expect(screen.getByText('SUB-2024-001')).toBeInTheDocument();
        expect(screen.getByText('Property • CA')).toBeInTheDocument();
        expect(screen.getByText('Willis Towers Watson')).toBeInTheDocument();
    });

    it('displays appetite chips correctly', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('Green')).toBeInTheDocument();
        });

        expect(screen.getByText('Amber')).toBeInTheDocument();
        expect(screen.getByText('Red')).toBeInTheDocument();
    });

    it('displays SLA badges correctly', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('18.5h')).toBeInTheDocument(); // ON_TIME with hours
        });

        expect(screen.getByText('4.2h')).toBeInTheDocument(); // AT_RISK with hours
        expect(screen.getByText('Overdue')).toBeInTheDocument(); // OVERDUE
    });

    it('displays data completeness progress bars', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('Data Completeness')).toBeInTheDocument();
        });

        // Check for multiple completeness percentages
        expect(screen.getByText('85%')).toBeInTheDocument();
        expect(screen.getByText('65%')).toBeInTheDocument();
    });

    it('displays premium indications when available', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText(/Premium Range:/)).toBeInTheDocument();
        });

        expect(screen.getByText('$85,000 - $95,000')).toBeInTheDocument();
        expect(screen.getByText('$125,000 - $145,000')).toBeInTheDocument();
    });

    it('shows "View All" button that links to submissions page', async () => {
        renderWithProviders(<MyQueue />);

        const viewAllButton = screen.getByText('View All');
        expect(viewAllButton).toBeInTheDocument();
        expect(viewAllButton.closest('a')).toHaveAttribute('href', '/submissions');
    });

    it('limits submissions to 6 items', async () => {
        // Mock more than 6 submissions
        const manySubmissions = Array.from({ length: 10 }, (_, i) =>
            mockSubmission({
                id: `TEST-${i + 1}`,
                insuredName: `Company ${i + 1}`
            })
        );

        server.use(
            http.get('/api/dashboard/queue', () => {
                return HttpResponse.json(manySubmissions);
            })
        );

        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('Company 1')).toBeInTheDocument();
        });

        // Should show only first 6 companies
        expect(screen.getByText('Company 6')).toBeInTheDocument();
        expect(screen.queryByText('Company 7')).not.toBeInTheDocument();
    });

    it('handles empty queue state', async () => {
        server.use(
            http.get('/api/dashboard/queue', () => {
                return HttpResponse.json([]);
            })
        );

        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('No submissions in your queue')).toBeInTheDocument();
        });
    });

    it('handles API error gracefully', async () => {
        server.use(
            http.get('/api/dashboard/queue', () => {
                return HttpResponse.json({ error: 'Server error' }, { status: 500 });
            })
        );

        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('Failed to load submissions')).toBeInTheDocument();
        });
    });

    it('formats total insured value correctly', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('$25.0M TIV')).toBeInTheDocument(); // 25M TIV
        });

        expect(screen.getByText('$50.0M TIV')).toBeInTheDocument(); // 50M TIV
        expect(screen.getByText('$75.0M TIV')).toBeInTheDocument(); // 75M TIV
    });

    it('displays submission age correctly', async () => {
        renderWithProviders(<MyQueue />);

        await waitFor(() => {
            expect(screen.getByText('3 days old')).toBeInTheDocument();
        });

        expect(screen.getByText('12 days old')).toBeInTheDocument();
        expect(screen.getByText('8 days old')).toBeInTheDocument();
    });
});
