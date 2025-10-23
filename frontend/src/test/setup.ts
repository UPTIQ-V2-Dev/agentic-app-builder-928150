import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll, afterAll, vi } from 'vitest';
import { server } from '@/__tests__/mocks/server';
import React from 'react';

// Mock React.act for React 19 compatibility
// React 19 doesn't export act anymore, but @testing-library/react expects it
if (!React.act) {
    (React as any).act = (callback: () => void | Promise<void>) => {
        if (typeof callback === 'function') {
            const result = callback();
            if (result && typeof result.then === 'function') {
                return result;
            }
            return Promise.resolve();
        }
        return Promise.resolve();
    };
}

// Setup MSW
beforeAll(() => server.listen());
afterEach(() => {
    server.resetHandlers();
    cleanup();
});
afterAll(() => server.close());

// Global environment mocking for tests
vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
        matches: false,
        addListener: vi.fn(),
        removeListener: vi.fn()
    }))
);

// Mock ResizeObserver for Recharts
vi.stubGlobal(
    'ResizeObserver',
    vi.fn(() => ({
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn()
    }))
);

// Mock IntersectionObserver
vi.stubGlobal(
    'IntersectionObserver',
    vi.fn(() => ({
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn()
    }))
);

// Mock window.innerWidth for mobile detection
Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: 1024
});

// Global mocks for hooks
vi.mock('@/hooks/use-mobile', () => ({
    useIsMobile: () => false
}));
