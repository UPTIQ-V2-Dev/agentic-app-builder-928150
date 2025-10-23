import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FileText } from 'lucide-react';
import { MetricWidget } from '@/components/ui/metric-widget';

describe('MetricWidget', () => {
    it('renders title and value correctly', () => {
        render(
            <MetricWidget
                title='Test Metric'
                value={42}
            />
        );

        expect(screen.getByText('Test Metric')).toBeInTheDocument();
        expect(screen.getByText('42')).toBeInTheDocument();
    });

    it('renders with icon when provided', () => {
        render(
            <MetricWidget
                title='Files'
                value='10'
                icon={FileText}
            />
        );

        // Lucide icons don't have accessible names by default, so we check for SVG
        expect(document.querySelector('svg')).toBeInTheDocument();
    });

    it('displays change information when provided', () => {
        render(
            <MetricWidget
                title='Growth'
                value='100'
                change={{ value: 15, period: 'last week' }}
                trend='up'
            />
        );

        expect(screen.getByText('+15% from last week')).toBeInTheDocument();
    });

    it('displays negative change correctly', () => {
        render(
            <MetricWidget
                title='Decline'
                value='50'
                change={{ value: -10, period: 'yesterday' }}
                trend='down'
            />
        );

        expect(screen.getByText('-10% from yesterday')).toBeInTheDocument();
    });

    it('applies correct trend colors', () => {
        const { rerender } = render(
            <MetricWidget
                title='Test'
                value='100'
                change={{ value: 10, period: 'week' }}
                trend='up'
            />
        );

        expect(screen.getByText('+10% from week')).toHaveClass('text-green-600');

        rerender(
            <MetricWidget
                title='Test'
                value='100'
                change={{ value: -5, period: 'week' }}
                trend='down'
            />
        );

        expect(screen.getByText('-5% from week')).toHaveClass('text-red-600');

        rerender(
            <MetricWidget
                title='Test'
                value='100'
                change={{ value: 0, period: 'week' }}
                trend='neutral'
            />
        );

        expect(screen.getByText('0% from week')).toHaveClass('text-muted-foreground');
    });

    it('applies custom className', () => {
        render(
            <MetricWidget
                title='Custom'
                value='test'
                className='custom-widget'
            />
        );

        const widget = screen.getByText('Custom').closest('.custom-widget');
        expect(widget).toBeInTheDocument();
    });
});
