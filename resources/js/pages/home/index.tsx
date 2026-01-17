import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

const HomePage = () => {
    return (
        <AppLayout>
            <Head title="Home" />
            <div>HomePage</div>
        </AppLayout>
    );
};

export default HomePage;
