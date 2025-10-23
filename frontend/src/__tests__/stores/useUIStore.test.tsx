import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useUIStore } from '@/stores/useUIStore';

describe('useUIStore', () => {
    beforeEach(() => {
        // Reset store state before each test
        useUIStore.setState({
            isSidebarCollapsed: false,
            isCoPilotCollapsed: false,
            isMobile: false,
            coPilotMode: 'ASK',
            currentPage: 'dashboard'
        });
    });

    it('initializes with default values', () => {
        const { result } = renderHook(() => useUIStore());

        expect(result.current.isSidebarCollapsed).toBe(false);
        expect(result.current.isCoPilotCollapsed).toBe(false);
        expect(result.current.isMobile).toBe(false);
        expect(result.current.coPilotMode).toBe('ASK');
        expect(result.current.currentPage).toBe('dashboard');
    });

    it('toggles sidebar correctly', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.toggleSidebar();
        });

        expect(result.current.isSidebarCollapsed).toBe(true);

        act(() => {
            result.current.toggleSidebar();
        });

        expect(result.current.isSidebarCollapsed).toBe(false);
    });

    it('toggles co-pilot correctly', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.toggleCoPilot();
        });

        expect(result.current.isCoPilotCollapsed).toBe(true);

        act(() => {
            result.current.toggleCoPilot();
        });

        expect(result.current.isCoPilotCollapsed).toBe(false);
    });

    it('sets co-pilot mode correctly', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.setCoPilotMode('ACT');
        });

        expect(result.current.coPilotMode).toBe('ACT');

        act(() => {
            result.current.setCoPilotMode('REVIEW');
        });

        expect(result.current.coPilotMode).toBe('REVIEW');

        act(() => {
            result.current.setCoPilotMode('ASK');
        });

        expect(result.current.coPilotMode).toBe('ASK');
    });

    it('sets current page correctly', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.setCurrentPage('submissions');
        });

        expect(result.current.currentPage).toBe('submissions');

        act(() => {
            result.current.setCurrentPage('workspace');
        });

        expect(result.current.currentPage).toBe('workspace');
    });

    it('sets mobile state correctly', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.setIsMobile(true);
        });

        expect(result.current.isMobile).toBe(true);

        act(() => {
            result.current.setIsMobile(false);
        });

        expect(result.current.isMobile).toBe(false);
    });

    it('maintains state across multiple actions', () => {
        const { result } = renderHook(() => useUIStore());

        act(() => {
            result.current.toggleSidebar();
            result.current.setCoPilotMode('ACT');
            result.current.setCurrentPage('analytics');
            result.current.setIsMobile(true);
        });

        expect(result.current.isSidebarCollapsed).toBe(true);
        expect(result.current.coPilotMode).toBe('ACT');
        expect(result.current.currentPage).toBe('analytics');
        expect(result.current.isMobile).toBe(true);
        expect(result.current.isCoPilotCollapsed).toBe(false); // Should remain unchanged
    });

    it('supports multiple store subscriptions', () => {
        const { result: result1 } = renderHook(() => useUIStore());
        const { result: result2 } = renderHook(() => useUIStore());

        act(() => {
            result1.current.toggleSidebar();
        });

        // Both hooks should reflect the same state
        expect(result1.current.isSidebarCollapsed).toBe(true);
        expect(result2.current.isSidebarCollapsed).toBe(true);

        act(() => {
            result2.current.setCoPilotMode('REVIEW');
        });

        // Both hooks should reflect the updated co-pilot mode
        expect(result1.current.coPilotMode).toBe('REVIEW');
        expect(result2.current.coPilotMode).toBe('REVIEW');
    });
});
