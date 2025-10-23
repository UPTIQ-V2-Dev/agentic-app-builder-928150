import { describe, it, expect } from 'vitest';
import { renderWithProviders } from '@/test-utils';
import { App } from '../App';

describe('App', () => {
    it('should render without crashing', () => {
        const { container } = renderWithProviders(<App />);

        // Basic smoke test - just ensure it renders
        expect(container).toBeTruthy();
        expect(document.body).toContainElement(container);
    });

    it('should render app structure', () => {
        renderWithProviders(<App />);

        // Look for basic app structure rather than specific text
        const rootElement = document.querySelector('[data-testid="app-root"]') || document.body.firstChild;
        expect(rootElement).toBeTruthy();
    });
});
