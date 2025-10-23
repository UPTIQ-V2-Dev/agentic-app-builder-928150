import { api } from '@/lib/api';
import type {
    Submission,
    DashboardMetrics,
    RiskHeatmapData,
    AgingFunnelData,
    ExceptionData,
    UtilizationMetric
} from '@/types/underwriting';
import {
    mockSubmissions,
    mockDashboardMetrics,
    mockRiskHeatmapData,
    mockAgingFunnelData,
    mockExceptionData,
    mockUtilizationMetrics
} from '@/data/dashboardMockData';

export const getDashboardMetrics = async (): Promise<DashboardMetrics> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return mockDashboardMetrics;
    }

    const response = await api.get<DashboardMetrics>('/dashboard/metrics');
    return response.data;
};

export const getMyQueue = async (): Promise<Submission[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        return mockSubmissions;
    }

    const response = await api.get<Submission[]>('/dashboard/queue');
    return response.data;
};

export const getRiskHeatmapData = async (): Promise<RiskHeatmapData> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 600));
        return mockRiskHeatmapData;
    }

    const response = await api.get<RiskHeatmapData>('/dashboard/heatmap');
    return response.data;
};

export const getAgingFunnelData = async (): Promise<AgingFunnelData> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 700));
        return mockAgingFunnelData;
    }

    const response = await api.get<AgingFunnelData>('/dashboard/aging-funnel');
    return response.data;
};

export const getExceptionData = async (): Promise<ExceptionData[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return mockExceptionData;
    }

    const response = await api.get<ExceptionData[]>('/dashboard/exceptions');
    return response.data;
};

export const getUtilizationMetrics = async (): Promise<UtilizationMetric[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 900));
        return mockUtilizationMetrics;
    }

    const response = await api.get<UtilizationMetric[]>('/dashboard/utilization');
    return response.data;
};
