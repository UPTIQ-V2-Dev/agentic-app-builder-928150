import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import type { Submission, DashboardMetrics, UtilizationMetric } from '@/types/underwriting';

// Create a test query client with appropriate test configuration
const createTestQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                staleTime: Infinity
            },
            mutations: {
                retry: false
            }
        }
    });

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
    route?: string;
    queryClient?: QueryClient;
}

export const renderWithProviders = (
    ui: ReactElement,
    { route = '/', queryClient = createTestQueryClient(), ...renderOptions }: CustomRenderOptions = {}
) => {
    // Set initial route if provided
    if (route !== '/') {
        window.history.pushState({}, 'Test page', route);
    }

    const Wrapper = ({ children }: { children: React.ReactNode }) => {
        return (
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <ThemeProvider
                        attribute='class'
                        defaultTheme='light'
                        enableSystem
                    >
                        {children}
                    </ThemeProvider>
                </BrowserRouter>
            </QueryClientProvider>
        );
    };

    return {
        queryClient,
        ...render(ui, { wrapper: Wrapper, ...renderOptions })
    };
};

// Mock data generators for tests
export const mockSubmission = (overrides: Partial<Submission> = {}): Submission => ({
    id: 'TEST-001',
    insuredName: 'Test Company Inc',
    brokerName: 'Test Broker LLC',
    lob: 'Property',
    state: 'CA',
    effectiveDate: '2024-03-01',
    appetiteLevel: 'GREEN',
    status: 'IN_REVIEW',
    priority: 'MEDIUM',
    dataCompleteness: 80,
    ageInDays: 5,
    slaStatus: 'ON_TIME',
    slaHoursRemaining: 15.5,
    totalInsuredValue: 10000000,
    premiumIndication: { min: 50000, max: 60000 },
    ...overrides
});

export const mockDashboardMetrics = (overrides: Partial<DashboardMetrics> = {}): DashboardMetrics => ({
    myQueueCount: 15,
    overdueCount: 2,
    quotedToday: 5,
    avgTurnaroundTime: 4.2,
    slaComplianceRate: 94.5,
    ...overrides
});

export const mockUtilizationMetric = (overrides: Partial<UtilizationMetric> = {}): UtilizationMetric => ({
    userId: 'test-user-1',
    userName: 'Test User',
    activeSubmissions: 8,
    completedThisWeek: 12,
    utilizationPercent: 85,
    ...overrides
});

// Custom matchers and utilities
export const waitForLoadingToFinish = () => {
    return new Promise(resolve => setTimeout(resolve, 0));
};
