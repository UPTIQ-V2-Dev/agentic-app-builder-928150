import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppetiteChip } from '@/components/ui/appetite-chip';

describe('AppetiteChip', () => {
    it('renders green appetite chip correctly', () => {
        render(<AppetiteChip level='GREEN' />);

        const chip = screen.getByText('Green');
        expect(chip).toBeInTheDocument();
        expect(chip).toHaveClass('bg-green-500');
    });

    it('renders amber appetite chip correctly', () => {
        render(<AppetiteChip level='AMBER' />);

        const chip = screen.getByText('Amber');
        expect(chip).toBeInTheDocument();
        expect(chip).toHaveClass('bg-yellow-500');
    });

    it('renders red appetite chip correctly', () => {
        render(<AppetiteChip level='RED' />);

        const chip = screen.getByText('Red');
        expect(chip).toBeInTheDocument();
        expect(chip).toHaveClass('bg-red-500');
    });

    it('applies custom className', () => {
        render(
            <AppetiteChip
                level='GREEN'
                className='custom-class'
            />
        );

        const chip = screen.getByText('Green');
        expect(chip).toHaveClass('custom-class');
    });
});
