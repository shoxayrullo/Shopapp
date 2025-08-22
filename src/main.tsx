import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router-dom';
import {store} from '../src/app/store/store'
import appRouter from './app/appRouter';
import './shared/style/main.css';
import './shared/style/font.css'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Provider} from 'react-redux';
import {ReactQueryDevtools} from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <ReactQueryDevtools initialIsOpen={false}/>
                <RouterProvider router={appRouter}/>
            </QueryClientProvider>
        </Provider>
    </StrictMode>,
)
