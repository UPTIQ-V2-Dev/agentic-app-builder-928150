export type AppetiteLevel = 'GREEN' | 'AMBER' | 'RED';

export type SubmissionStatus = 'NEW' | 'IN_REVIEW' | 'RFI_SENT' | 'AWAITING_APPROVAL' | 'QUOTED' | 'BOUND' | 'DECLINED';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type SLAStatus = 'ON_TIME' | 'AT_RISK' | 'OVERDUE';

export interface Submission {
    id: string;
    insuredName: string;
    brokerName: string;
    lob: string; // Line of Business
    state: string;
    effectiveDate: string;
    appetiteLevel: AppetiteLevel;
    status: SubmissionStatus;
    priority: Priority;
    dataCompleteness: number; // percentage
    ageInDays: number;
    slaStatus: SLAStatus;
    slaHoursRemaining?: number;
    totalInsuredValue?: number;
    premiumIndication?: {
        min: number;
        max: number;
    };
}

export interface DashboardMetrics {
    myQueueCount: number;
    overdueCount: number;
    quotedToday: number;
    avgTurnaroundTime: number;
    slaComplianceRate: number;
}

export interface RiskHeatmapData {
    green: number;
    amber: number;
    red: number;
}

export interface AgingFunnelData {
    new: number;
    inReview: number;
    rfiSent: number;
    awaitingApproval: number;
    quoted: number;
}

export interface ExceptionData {
    type: string;
    count: number;
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface UtilizationMetric {
    userId: string;
    userName: string;
    activeSubmissions: number;
    completedThisWeek: number;
    utilizationPercent: number;
}

// Co-Pilot Types
export type CoPilotMode = 'ASK' | 'ACT' | 'REVIEW';

export interface CoPilotInsight {
    id: string;
    type: 'INSIGHT' | 'TASK' | 'FIXUP';
    title: string;
    body: string;
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
    links?: Array<{
        label: string;
        target: string;
    }>;
    createdAt: string;
}

export interface ProposedChange {
    path: string;
    old: any;
    new: any;
    confidence: number;
    source: {
        docId?: string;
        page?: number;
        selector?: string;
    };
}

export interface CoPilotAction {
    actionId: string;
    submissionId?: string;
    inputs: Record<string, any>;
    proposedChanges?: ProposedChange[];
    next?: {
        requiresReview: boolean;
    };
}

export interface FilterOptions {
    lobs: string[];
    states: string[];
    statuses: SubmissionStatus[];
    appetiteLevels: AppetiteLevel[];
    brokers: string[];
}
