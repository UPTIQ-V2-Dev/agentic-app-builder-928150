import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';

interface ComingSoonPageProps {
    title: string;
    description?: string;
}

export const ComingSoonPage = ({ title, description }: ComingSoonPageProps) => {
    return (
        <div className='flex-1 flex items-center justify-center p-6'>
            <Card className='w-full max-w-md'>
                <CardHeader className='text-center'>
                    <div className='mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4'>
                        <Construction className='h-6 w-6 text-muted-foreground' />
                    </div>
                    <CardTitle className='text-2xl'>{title}</CardTitle>
                </CardHeader>
                <CardContent className='text-center space-y-4'>
                    <p className='text-muted-foreground'>
                        {description ||
                            `The ${title} module is currently under development and will be available soon.`}
                    </p>
                    <p className='text-sm text-muted-foreground'>
                        This feature will include comprehensive functionality for managing {title.toLowerCase()}{' '}
                        efficiently.
                    </p>
                    <Link to='/dashboard'>
                        <Button
                            variant='outline'
                            className='gap-2'
                        >
                            <ArrowLeft className='h-4 w-4' />
                            Back to Dashboard
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
};
