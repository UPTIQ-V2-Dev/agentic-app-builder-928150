import type {
    Submission,
    DashboardMetrics,
    RiskHeatmapData,
    AgingFunnelData,
    ExceptionData,
    UtilizationMetric
} from '@/types/underwriting';

export const mockSubmissions: Submission[] = [
    {
        id: 'SUB-2024-001',
        insuredName: 'Acme Manufacturing Corp',
        brokerName: 'Willis Towers Watson',
        lob: 'Property',
        state: 'CA',
        effectiveDate: '2024-03-01',
        appetiteLevel: 'GREEN',
        status: 'IN_REVIEW',
        priority: 'HIGH',
        dataCompleteness: 85,
        ageInDays: 3,
        slaStatus: 'ON_TIME',
        slaHoursRemaining: 18.5,
        totalInsuredValue: 25000000,
        premiumIndication: { min: 85000, max: 95000 }
    },
    {
        id: 'SUB-2024-002',
        insuredName: 'Global Tech Solutions Inc',
        brokerName: 'Marsh McLennan',
        lob: 'Cyber',
        state: 'NY',
        effectiveDate: '2024-02-15',
        appetiteLevel: 'AMBER',
        status: 'RFI_SENT',
        priority: 'MEDIUM',
        dataCompleteness: 65,
        ageInDays: 12,
        slaStatus: 'AT_RISK',
        slaHoursRemaining: 4.2,
        totalInsuredValue: 50000000,
        premiumIndication: { min: 125000, max: 145000 }
    },
    {
        id: 'SUB-2024-003',
        insuredName: 'Metro Healthcare System',
        brokerName: 'Aon',
        lob: 'General Liability',
        state: 'TX',
        effectiveDate: '2024-04-01',
        appetiteLevel: 'RED',
        status: 'AWAITING_APPROVAL',
        priority: 'CRITICAL',
        dataCompleteness: 45,
        ageInDays: 8,
        slaStatus: 'OVERDUE',
        slaHoursRemaining: 0,
        totalInsuredValue: 75000000
    },
    {
        id: 'SUB-2024-004',
        insuredName: 'Regional Retail Chain',
        brokerName: 'Gallagher',
        lob: 'Property',
        state: 'FL',
        effectiveDate: '2024-03-15',
        appetiteLevel: 'GREEN',
        status: 'QUOTED',
        priority: 'LOW',
        dataCompleteness: 95,
        ageInDays: 15,
        slaStatus: 'ON_TIME',
        totalInsuredValue: 15000000,
        premiumIndication: { min: 45000, max: 52000 }
    },
    {
        id: 'SUB-2024-005',
        insuredName: 'Industrial Equipment Co',
        brokerName: 'Brown & Brown',
        lob: 'Workers Comp',
        state: 'OH',
        effectiveDate: '2024-02-28',
        appetiteLevel: 'AMBER',
        status: 'NEW',
        priority: 'MEDIUM',
        dataCompleteness: 75,
        ageInDays: 2,
        slaStatus: 'ON_TIME',
        slaHoursRemaining: 22.0,
        totalInsuredValue: 30000000,
        premiumIndication: { min: 75000, max: 85000 }
    },
    {
        id: 'SUB-2024-006',
        insuredName: 'Coastal Logistics LLC',
        brokerName: 'Hub International',
        lob: 'Auto',
        state: 'WA',
        effectiveDate: '2024-03-10',
        appetiteLevel: 'GREEN',
        status: 'IN_REVIEW',
        priority: 'HIGH',
        dataCompleteness: 88,
        ageInDays: 5,
        slaStatus: 'ON_TIME',
        slaHoursRemaining: 12.3,
        totalInsuredValue: 8000000,
        premiumIndication: { min: 28000, max: 32000 }
    }
];

export const mockDashboardMetrics: DashboardMetrics = {
    myQueueCount: 24,
    overdueCount: 3,
    quotedToday: 8,
    avgTurnaroundTime: 5.2,
    slaComplianceRate: 92.5
};

export const mockRiskHeatmapData: RiskHeatmapData = {
    green: 45,
    amber: 28,
    red: 12
};

export const mockAgingFunnelData: AgingFunnelData = {
    new: 18,
    inReview: 24,
    rfiSent: 15,
    awaitingApproval: 8,
    quoted: 12
};

export const mockExceptionData: ExceptionData[] = [
    { type: 'High TIV', count: 8, severity: 'HIGH' },
    { type: 'Missing COPE', count: 15, severity: 'MEDIUM' },
    { type: 'CAT Zone', count: 6, severity: 'HIGH' },
    { type: 'Loss Ratio', count: 12, severity: 'MEDIUM' },
    { type: 'Credit Issues', count: 4, severity: 'LOW' }
];

export const mockUtilizationMetrics: UtilizationMetric[] = [
    {
        userId: 'user1',
        userName: 'John Doe',
        activeSubmissions: 12,
        completedThisWeek: 8,
        utilizationPercent: 85
    },
    {
        userId: 'user2',
        userName: 'Jane Smith',
        activeSubmissions: 15,
        completedThisWeek: 6,
        utilizationPercent: 92
    },
    {
        userId: 'user3',
        userName: 'Mike Johnson',
        activeSubmissions: 8,
        completedThisWeek: 10,
        utilizationPercent: 78
    },
    {
        userId: 'user4',
        userName: 'Sarah Wilson',
        activeSubmissions: 18,
        completedThisWeek: 5,
        utilizationPercent: 95
    },
    {
        userId: 'user5',
        userName: 'David Brown',
        activeSubmissions: 10,
        completedThisWeek: 7,
        utilizationPercent: 82
    }
];
