# Insurance Underwriting App - Implementation Plan

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **shadcn/ui** for component library
- **Vitest** + **React Testing Library** for testing
- **MSW** for API mocking
- **React Router** for routing
- **Zustand** for state management
- **React Hook Form** + **Zod** for forms and validation

## Application Architecture

### Core Layout Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── layout/               # Layout components
│   └── shared/               # Shared components
├── pages/                    # Page components
├── hooks/                    # Custom hooks
├── services/                 # API services
├── stores/                   # State management
├── types/                    # TypeScript types
├── utils/                    # Utility functions
└── __tests__/               # Test files
```

## Page-by-Page Implementation Plan

### 1. Global Shell & Layout

**Files:** `src/components/layout/`

- `AppShell.tsx` - Main application wrapper
- `TopBar.tsx` - Product switcher, search, SLA badge, notifications, user menu
- `LeftNav.tsx` - Primary navigation sidebar
- `CoPilotRail.tsx` - Always-visible right rail with collapsible functionality

**Components:**

- `ProductSwitcher` - Dropdown for product selection
- `GlobalSearch` - Search functionality
- `SLABadge` - Real-time SLA status indicator
- `NotificationCenter` - Notification dropdown
- `UserMenu` - User profile and settings
- `NavItem` - Reusable navigation item with active states

**API Endpoints:**

- `GET /api/user/profile` - User information
- `GET /api/notifications` - User notifications
- `GET /api/sla/status` - Current SLA status

### 2. Dashboard Page

**Files:** `src/pages/Dashboard/`

- `Dashboard.tsx` - Main dashboard container
- `MyQueue.tsx` - Personal submission queue
- `RiskHeatmap.tsx` - Risk & appetite visualization
- `AgingFunnel.tsx` - Submission aging pipeline
- `ExceptionRadar.tsx` - Exception type breakdown
- `UtilizationMetrics.tsx` - Team and user utilization

**Components:**

- `SubmissionCard` - Individual submission preview
- `AppetiteChip` - Color-coded appetite indicator
- `SLAMeter` - Visual SLA progress indicator
- `MetricWidget` - Reusable dashboard widget

**API Endpoints:**

- `GET /api/dashboard/queue` - User's submission queue
- `GET /api/dashboard/metrics` - Dashboard metrics
- `GET /api/dashboard/heatmap` - Risk appetite data

### 3. Submissions List & Triage

**Files:** `src/pages/Submissions/`

- `SubmissionsList.tsx` - Main submissions table
- `SubmissionsFilters.tsx` - Left filter panel
- `BulkActions.tsx` - Bulk operation controls

**Components:**

- `DataTable` - Reusable table component with sorting/filtering
- `FilterPanel` - Multi-select filters
- `DataCompletenessBar` - Progress bar for data completeness
- `BulkActionBar` - Action buttons for selected items

**API Endpoints:**

- `GET /api/submissions` - Submissions list with filters
- `POST /api/submissions/bulk-action` - Bulk operations
- `GET /api/submissions/filters` - Available filter options

### 4. Workspace (Submission Detail)

**Files:** `src/pages/Workspace/`

#### 4.1 Overview Tab

- `Overview.tsx` - Main overview container
- `SubmissionHeader.tsx` - Key submission details
- `AtAGlance.tsx` - Summary card
- `OpenTasks.tsx` - Tasks and RFIs
- `Timeline.tsx` - Activity timeline

#### 4.2 Documents Tab

- `Documents.tsx` - Document management
- `DocumentViewer.tsx` - PDF/image viewer with annotations
- `DocumentList.tsx` - File listing with status
- `ExtractedFieldsPanel.tsx` - Field extraction review

#### 4.3 Data Tab

- `DataEntry.tsx` - Form-based data entry
- `InsuredProfile.tsx` - Company information
- `Operations.tsx` - Business operations data
- `Locations.tsx` - Location details
- `Coverages.tsx` - Coverage information

#### 4.4 Risk & Appetite Tab

- `RiskAppetite.tsx` - Risk assessment display
- `RulesTrace.tsx` - Policy rule evaluation
- `PeerBenchmark.tsx` - Comparative analysis
- `RedFlags.tsx` - Risk flag indicators

#### 4.5 Loss Runs Tab

- `LossRuns.tsx` - Loss history analysis
- `LossTrendChart.tsx` - 5-year trend visualization
- `LossGrid.tsx` - Detailed loss data table

#### 4.6 Schedules/SOV Tab

- `SchedulesSOV.tsx` - Schedule of values
- `SOVImporter.tsx` - CSV/XLSX import utility
- `SOVGrid.tsx` - Editable data grid

#### 4.7 Rating Inputs Tab

- `RatingInputs.tsx` - Rating parameter entry
- `ScenarioBar.tsx` - Scenario management
- `ExposureEntry.tsx` - Exposure value inputs

#### 4.8 Exceptions & Approvals Tab

- `ExceptionsApprovals.tsx` - Exception management
- `ExceptionCard.tsx` - Individual exception display
- `ApprovalRequest.tsx` - Request approval workflow

#### 4.9 Quote Tab

- `Quote.tsx` - Quote composition
- `QuoteComposer.tsx` - Quote building interface
- `PremiumPanel.tsx` - Premium calculation display

#### 4.10 Bind Checklist Tab

- `BindChecklist.tsx` - Pre-binding checklist
- `ChecklistItem.tsx` - Individual checklist item

#### 4.11 Audit Tab

- `Audit.tsx` - Audit trail display
- `AuditLog.tsx` - Chronological activity log

**Shared Workspace Components:**

- `SubmissionNavigator` - Left navigation panel
- `ProvenanceIcon` - Data source indicator
- `ConfidenceIndicator` - AI confidence display
- `FieldWithProvenance` - Form field with source tracing

**API Endpoints:**

- `GET /api/submissions/:id` - Submission details
- `PUT /api/submissions/:id` - Update submission
- `GET /api/submissions/:id/documents` - Document list
- `POST /api/submissions/:id/documents` - Upload documents
- `GET /api/submissions/:id/audit` - Audit trail

### 5. Approvals Page

**Files:** `src/pages/Approvals/`

- `Approvals.tsx` - Approval inbox
- `ApprovalItem.tsx` - Individual approval request
- `ApprovalActions.tsx` - Approve/reject interface

**API Endpoints:**

- `GET /api/approvals` - Pending approvals
- `POST /api/approvals/:id/respond` - Approval response

### 6. Templates Page

**Files:** `src/pages/Templates/`

- `Templates.tsx` - Template management
- `RFITemplates.tsx` - RFI template editor
- `EmailTemplates.tsx` - Email template editor
- `CoverageTemplates.tsx` - Coverage clause templates

### 7. Analytics Page

**Files:** `src/pages/Analytics/`

- `Analytics.tsx` - Analytics dashboard
- `TATMetrics.tsx` - Turnaround time analysis
- `HitRatioChart.tsx` - Quote success rates
- `LeakageAnalysis.tsx` - Premium leakage tracking

### 8. Admin Page

**Files:** `src/pages/Admin/`

- `Admin.tsx` - Admin dashboard
- `ProductRules.tsx` - Business rule configuration
- `AppetiteSettings.tsx` - Appetite rule management
- `WorkflowSLAs.tsx` - SLA configuration

## Co-Pilot Integration

### Co-Pilot Component Architecture

**Files:** `src/components/copilot/`

- `CoPilot.tsx` - Main co-pilot container
- `AskMode.tsx` - Q&A interface
- `ActMode.tsx` - Action execution interface
- `ReviewMode.tsx` - Change review interface
- `CoPilotCard.tsx` - Individual insight/task cards
- `PromptInput.tsx` - Chat input component

**Co-Pilot Types:**

- `CoPilotMode` - Ask | Act | Review
- `CoPilotAction` - Action schema interface
- `CoPilotInsight` - Insight data structure
- `ProposedChange` - Field change proposal

## Common Utilities & Services

### Utilities (`src/utils/`)

- `formatters.ts` - Date, currency, number formatting
- `validation.ts` - Form validation schemas
- `constants.ts` - Application constants
- `helpers.ts` - General helper functions
- `types.ts` - Shared TypeScript types

### Services (`src/services/`)

- `api.ts` - Base API client
- `submissions.ts` - Submission-related API calls
- `documents.ts` - Document management APIs
- `copilot.ts` - Co-pilot interaction APIs
- `auth.ts` - Authentication service

### State Management (`src/stores/`)

- `useSubmissionStore.ts` - Submission data state
- `useUIStore.ts` - UI state (modals, panels, etc.)
- `useCoPilotStore.ts` - Co-pilot state
- `useUserStore.ts` - User session state

### Custom Hooks (`src/hooks/`)

- `useSubmission.ts` - Submission data management
- `useDocuments.ts` - Document handling
- `useCoPilot.ts` - Co-pilot interactions
- `useKeyboard.ts` - Keyboard shortcut handling
- `useLocalStorage.ts` - Local storage utilities

## Design System Components

### Core UI Components (`src/components/ui/`)

Using shadcn/ui as base with extensions:

- `appetite-chip.tsx` - Color-coded appetite indicators
- `sla-badge.tsx` - SLA status indicators
- `confidence-indicator.tsx` - AI confidence display
- `provenance-icon.tsx` - Data source tracing
- `diff-viewer.tsx` - Side-by-side change comparison
- `scenario-bar.tsx` - Quick scenario switching
- `exception-card.tsx` - Exception display card
- `data-table.tsx` - Advanced table with filtering/sorting

### Layout Components (`src/components/layout/`)

- `three-pane-layout.tsx` - Workspace layout container
- `split-view.tsx` - Resizable panel layout
- `sticky-nav.tsx` - Sticky navigation component

## Testing Strategy

### Test Organization

```
src/
├── __tests__/
│   ├── components/          # Component tests
│   ├── pages/              # Page integration tests
│   ├── hooks/              # Custom hook tests
│   ├── services/           # Service/API tests
│   └── utils/              # Utility function tests
├── setupTests.ts           # Test configuration
└── test-utils.tsx          # Test utilities and providers
```

### Testing Framework Setup

- **Vitest** - Fast unit test runner
- **React Testing Library** - Component testing utilities
- **MSW** - API mocking for integration tests
- **@testing-library/user-event** - User interaction simulation

### Test Utilities (`src/test-utils.tsx`)

```typescript
// Custom render with providers
export function renderWithProviders(ui: React.ReactElement, options?: {
  preloadedState?: Partial<RootState>
  route?: string
})

// Mock data generators
export const mockSubmission = (overrides?: Partial<Submission>) => ({ ... })
export const mockUser = (overrides?: Partial<User>) => ({ ... })
```

### MSW Setup (`src/__tests__/mocks/`)

- `handlers.ts` - Request handlers for all API endpoints
- `server.ts` - Test server configuration
- `browser.ts` - Browser server for development

### Key Test Patterns

#### 1. Component Tests

```typescript
// Example: SubmissionCard.test.tsx
describe('SubmissionCard', () => {
  it('displays submission information correctly', () => { ... })
  it('shows appropriate appetite chip color', () => { ... })
  it('handles click events', () => { ... })
})
```

#### 2. Page Integration Tests

```typescript
// Example: Dashboard.test.tsx
describe('Dashboard Page', () => {
  it('loads and displays user queue', () => { ... })
  it('filters submissions correctly', () => { ... })
  it('handles SLA alerts', () => { ... })
})
```

#### 3. Hook Tests

```typescript
// Example: useSubmission.test.tsx
describe('useSubmission', () => {
  it('fetches submission data', () => { ... })
  it('handles loading states', () => { ... })
  it('manages error states', () => { ... })
})
```

#### 4. Service Tests

```typescript
// Example: submissions.service.test.tsx
describe('SubmissionsService', () => {
  it('fetches submissions with filters', () => { ... })
  it('handles API errors gracefully', () => { ... })
  it('transforms response data correctly', () => { ... })
})
```

### Critical Test Cases

#### Form Validation

- Required field validation
- Data format validation (dates, currencies, emails)
- Business rule validation
- Cross-field validation dependencies

#### State Transitions

- Submission status changes
- Co-pilot mode switching
- Document processing states
- Approval workflows

#### Error Handling

- Network request failures
- Invalid response data
- Authentication errors
- Co-pilot API failures

#### Co-Pilot Integration

- Action execution and confirmation
- Change proposal acceptance/rejection
- Insight generation and display
- Audit trail creation

### Test Configuration Files

#### `src/setupTests.ts`

```typescript
import '@testing-library/jest-dom';
import { server } from './__tests__/mocks/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

#### `vitest.config.ts`

```typescript
export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts'
    }
});
```

### Testing Scripts

```json
{
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test"
}
```

## Implementation Phases

### Phase 1: Foundation (Week 1-2)

- Project setup with Vite, React 19, TypeScript
- Core layout components (AppShell, TopBar, LeftNav, CoPilotRail)
- Basic routing setup
- Design system foundation with shadcn/ui
- Authentication integration

### Phase 2: Core Pages (Week 3-4)

- Dashboard implementation
- Submissions list with filtering
- Basic workspace layout with Overview tab
- Co-pilot basic Ask mode
- Test setup and initial test coverage

### Phase 3: Workspace Details (Week 5-6)

- Documents tab with viewer
- Data entry forms
- Risk & Appetite display
- Co-pilot Review mode
- Expanded test coverage

### Phase 4: Advanced Features (Week 7-8)

- Remaining workspace tabs (Loss Runs, SOV, Rating, etc.)
- Co-pilot Act mode with confirmations
- Approvals workflow
- Analytics dashboard

### Phase 5: Polish & Optimization (Week 9-10)

- Templates management
- Admin functionality
- Performance optimization
- Comprehensive testing
- Accessibility improvements

This implementation plan provides a structured approach to building the insurance underwriting application with proper separation of concerns, comprehensive testing coverage, and a scalable architecture that can accommodate the complex AI co-pilot integration requirements.
