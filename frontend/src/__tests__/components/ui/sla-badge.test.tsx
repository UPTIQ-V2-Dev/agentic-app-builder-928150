import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SLABadge } from '@/components/ui/sla-badge';

describe('SLABadge', () => {
    it('displays hours remaining when status is ON_TIME', () => {
        render(
            <SLABadge
                status='ON_TIME'
                hoursRemaining={4.5}
            />
        );

        expect(screen.getByText('4.5h')).toBeInTheDocument();
        expect(screen.getByRole('img', { hidden: true })).toBeInTheDocument(); // Clock icon
    });

    it('displays "At Risk" when status is AT_RISK without hours', () => {
        render(<SLABadge status='AT_RISK' />);

        expect(screen.getByText('At Risk')).toBeInTheDocument();
    });

    it('displays "Overdue" when status is OVERDUE', () => {
        render(
            <SLABadge
                status='OVERDUE'
                hoursRemaining={0}
            />
        );

        expect(screen.getByText('Overdue')).toBeInTheDocument();
    });

    it('applies correct color classes for different statuses', () => {
        const { rerender } = render(
            <SLABadge
                status='ON_TIME'
                hoursRemaining={5}
            />
        );
        expect(screen.getByText('5h')).toHaveClass('bg-green-500');

        rerender(<SLABadge status='AT_RISK' />);
        expect(screen.getByText('At Risk')).toHaveClass('bg-yellow-500');

        rerender(<SLABadge status='OVERDUE' />);
        expect(screen.getByText('Overdue')).toHaveClass('bg-red-500');
    });

    it('applies custom className', () => {
        render(
            <SLABadge
                status='ON_TIME'
                className='custom-class'
            />
        );

        expect(screen.getByText('On Time')).toHaveClass('custom-class');
    });
});
