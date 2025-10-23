import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    getDashboardMetrics,
    getMyQueue,
    getRiskHeatmapData,
    getAgingFunnelData,
    getExceptionData,
    getUtilizationMetrics
} from '@/services/dashboard';
import { server } from '@/__tests__/mocks/server';
import { http, HttpResponse } from 'msw';
import {
    mockDashboardMetrics,
    mockSubmissions,
    mockRiskHeatmapData,
    mockAgingFunnelData,
    mockExceptionData,
    mockUtilizationMetrics
} from '@/data/dashboardMockData';

// Mock environment variable
const mockEnv = vi.fn();

// Create a more robust mock for import.meta.env
Object.defineProperty(globalThis, 'import', {
    value: {
        meta: {
            env: new Proxy(
                {},
                {
                    get(_, prop) {
                        if (prop === 'VITE_USE_MOCK_DATA') {
                            return mockEnv();
                        }
                        return undefined;
                    }
                }
            )
        }
    },
    configurable: true
});

describe('Dashboard Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('getDashboardMetrics', () => {
        it('returns mock data when VITE_USE_MOCK_DATA is true', async () => {
            mockEnv.mockReturnValue('true');

            const metrics = await getDashboardMetrics();

            expect(metrics).toEqual(mockDashboardMetrics);
        });

        it('makes API call when VITE_USE_MOCK_DATA is false', async () => {
            mockEnv.mockReturnValue('false');

            const metrics = await getDashboardMetrics();

            expect(metrics).toEqual(mockDashboardMetrics);
        });

        it('handles API errors gracefully', async () => {
            mockEnv.mockReturnValue('false');

            server.use(
                http.get('/api/v1/dashboard/metrics', () => {
                    return HttpResponse.json({ error: 'Server error' }, { status: 500 });
                })
            );

            await expect(getDashboardMetrics()).rejects.toThrow();
        });
    });

    describe('getMyQueue', () => {
        it('returns mock submissions when using mock data', async () => {
            mockEnv.mockReturnValue('true');

            const submissions = await getMyQueue();

            expect(submissions).toEqual(mockSubmissions);
            expect(Array.isArray(submissions)).toBe(true);
            expect(submissions.length).toBeGreaterThan(0);
        });

        it('makes API call when not using mock data', async () => {
            mockEnv.mockReturnValue('false');

            const submissions = await getMyQueue();

            expect(submissions).toEqual(mockSubmissions);
        });

        it('handles empty queue response', async () => {
            mockEnv.mockReturnValue('false');

            server.use(
                http.get('/api/v1/dashboard/queue', () => {
                    return HttpResponse.json([]);
                })
            );

            const submissions = await getMyQueue();

            expect(submissions).toEqual([]);
        });
    });

    describe('getRiskHeatmapData', () => {
        it('returns risk heatmap data with correct structure', async () => {
            mockEnv.mockReturnValue('true');

            const heatmapData = await getRiskHeatmapData();

            expect(heatmapData).toEqual(mockRiskHeatmapData);
            expect(heatmapData).toHaveProperty('green');
            expect(heatmapData).toHaveProperty('amber');
            expect(heatmapData).toHaveProperty('red');
            expect(typeof heatmapData.green).toBe('number');
            expect(typeof heatmapData.amber).toBe('number');
            expect(typeof heatmapData.red).toBe('number');
        });

        it('makes API call to correct endpoint', async () => {
            mockEnv.mockReturnValue('false');

            const heatmapData = await getRiskHeatmapData();

            expect(heatmapData).toEqual(mockRiskHeatmapData);
        });
    });

    describe('getAgingFunnelData', () => {
        it('returns aging funnel data with all stages', async () => {
            mockEnv.mockReturnValue('true');

            const funnelData = await getAgingFunnelData();

            expect(funnelData).toEqual(mockAgingFunnelData);
            expect(funnelData).toHaveProperty('new');
            expect(funnelData).toHaveProperty('inReview');
            expect(funnelData).toHaveProperty('rfiSent');
            expect(funnelData).toHaveProperty('awaitingApproval');
            expect(funnelData).toHaveProperty('quoted');
        });
    });

    describe('getExceptionData', () => {
        it('returns array of exception data', async () => {
            mockEnv.mockReturnValue('true');

            const exceptionData = await getExceptionData();

            expect(Array.isArray(exceptionData)).toBe(true);
            expect(exceptionData).toEqual(mockExceptionData);

            if (exceptionData.length > 0) {
                const firstException = exceptionData[0];
                expect(firstException).toHaveProperty('type');
                expect(firstException).toHaveProperty('count');
                expect(firstException).toHaveProperty('severity');
                expect(['HIGH', 'MEDIUM', 'LOW']).toContain(firstException.severity);
            }
        });
    });

    describe('getUtilizationMetrics', () => {
        it('returns array of utilization metrics', async () => {
            mockEnv.mockReturnValue('true');

            const utilizationData = await getUtilizationMetrics();

            expect(Array.isArray(utilizationData)).toBe(true);
            expect(utilizationData).toEqual(mockUtilizationMetrics);

            if (utilizationData.length > 0) {
                const firstMetric = utilizationData[0];
                expect(firstMetric).toHaveProperty('userId');
                expect(firstMetric).toHaveProperty('userName');
                expect(firstMetric).toHaveProperty('activeSubmissions');
                expect(firstMetric).toHaveProperty('completedThisWeek');
                expect(firstMetric).toHaveProperty('utilizationPercent');
                expect(typeof firstMetric.utilizationPercent).toBe('number');
            }
        });
    });

    describe('API delay simulation', () => {
        it('simulates realistic API delays for mock data', async () => {
            mockEnv.mockReturnValue('true');

            const start = Date.now();
            await getDashboardMetrics();
            const end = Date.now();

            // Should take at least 800ms (simulated delay) but less than 2000ms in normal test conditions
            expect(end - start).toBeGreaterThan(700);
            expect(end - start).toBeLessThan(2000);
        });
    });

    describe('Data validation', () => {
        it('validates dashboard metrics structure', async () => {
            mockEnv.mockReturnValue('true');

            const metrics = await getDashboardMetrics();

            expect(metrics).toMatchObject({
                myQueueCount: expect.any(Number),
                overdueCount: expect.any(Number),
                quotedToday: expect.any(Number),
                avgTurnaroundTime: expect.any(Number),
                slaComplianceRate: expect.any(Number)
            });
        });

        it('validates submission structure', async () => {
            mockEnv.mockReturnValue('true');

            const submissions = await getMyQueue();

            if (submissions.length > 0) {
                const submission = submissions[0];
                expect(submission).toMatchObject({
                    id: expect.any(String),
                    insuredName: expect.any(String),
                    brokerName: expect.any(String),
                    lob: expect.any(String),
                    state: expect.any(String),
                    effectiveDate: expect.any(String),
                    appetiteLevel: expect.stringMatching(/^(GREEN|AMBER|RED)$/),
                    status: expect.any(String),
                    priority: expect.stringMatching(/^(LOW|MEDIUM|HIGH|CRITICAL)$/),
                    dataCompleteness: expect.any(Number),
                    ageInDays: expect.any(Number),
                    slaStatus: expect.stringMatching(/^(ON_TIME|AT_RISK|OVERDUE)$/)
                });
            }
        });
    });
});
