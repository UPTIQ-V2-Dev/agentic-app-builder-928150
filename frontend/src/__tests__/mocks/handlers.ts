import { http, HttpResponse } from 'msw';
import {
    mockSubmissions,
    mockDashboardMetrics,
    mockRiskHeatmapData,
    mockAgingFunnelData,
    mockExceptionData,
    mockUtilizationMetrics
} from '@/data/dashboardMockData';

// Base API URL - adjust according to your API configuration
const API_BASE = '/api/v1';

export const handlers = [
    // Dashboard endpoints
    http.get(`${API_BASE}/dashboard/metrics`, () => {
        return HttpResponse.json(mockDashboardMetrics);
    }),

    http.get(`${API_BASE}/dashboard/queue`, () => {
        return HttpResponse.json(mockSubmissions);
    }),

    http.get(`${API_BASE}/dashboard/heatmap`, () => {
        return HttpResponse.json(mockRiskHeatmapData);
    }),

    http.get(`${API_BASE}/dashboard/aging-funnel`, () => {
        return HttpResponse.json(mockAgingFunnelData);
    }),

    http.get(`${API_BASE}/dashboard/exceptions`, () => {
        return HttpResponse.json(mockExceptionData);
    }),

    http.get(`${API_BASE}/dashboard/utilization`, () => {
        return HttpResponse.json(mockUtilizationMetrics);
    }),

    // User endpoints (from existing auth service)
    http.get(`${API_BASE}/user/profile`, () => {
        return HttpResponse.json({
            id: 'test-user-1',
            email: 'test.user@example.com',
            name: 'Test User',
            role: 'UNDERWRITER'
        });
    }),

    http.get(`${API_BASE}/notifications`, () => {
        return HttpResponse.json([
            {
                id: '1',
                title: 'SLA Alert',
                message: 'Submission ABC-123 approaching deadline',
                type: 'warning',
                timestamp: '2024-01-15T10:30:00Z'
            },
            {
                id: '2',
                title: 'New RFI Response',
                message: 'Broker responded to missing documents request',
                type: 'info',
                timestamp: '2024-01-15T09:15:00Z'
            }
        ]);
    }),

    http.get(`${API_BASE}/sla/status`, () => {
        return HttpResponse.json({
            status: 'ON_TIME',
            hoursRemaining: 4.5,
            totalSubmissions: 25,
            atRiskCount: 3,
            overdueCount: 1
        });
    }),

    // Error scenarios for testing
    http.get(`${API_BASE}/dashboard/metrics-error`, () => {
        return HttpResponse.json({ error: 'Internal server error' }, { status: 500 });
    }),

    // Slow response for loading state testing
    http.get(`${API_BASE}/dashboard/metrics-slow`, async () => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        return HttpResponse.json(mockDashboardMetrics);
    })
];
