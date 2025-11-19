import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import Layout from './Layout';
import { ProfilePage } from './pages';

// Create a client
const queryClient = new QueryClient()

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Navigate to="/pokemon" replace />,
        },
        {
          path: "/profile",
          element: <ProfilePage />,
        },
        {
          path: "/pokemon",
          element: <ListPage />,
        },
        {
          path: "/pokemon/:pokemonName",
          element: <DetailPage />,
        },
      ],
    },
  ]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

export default App