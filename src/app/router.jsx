import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Documents from '../pages/Documents/Documents';
import DocumentDetail from '../pages/Documents/DocumentDetail';
import Expenses from '../pages/Expenses/Expenses';
import ClaimPrep from '../pages/Expenses/ClaimPrep';
import Community from '../pages/Community/Community';
import CommunityDetail from '../pages/Community/CommunityDetail';
import CommunityNew from '../pages/Community/CommunityNew';
import Report from '../pages/Report/Report';

/**
 * 앱 라우터 설정
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/documents',
    element: <Documents />,
  },
  {
    path: '/documents/:id',
    element: <DocumentDetail />,
  },
  {
    path: '/expenses',
    element: <Expenses />,
  },
  {
    path: '/expenses/claim/:id',
    element: <ClaimPrep />,
  },
  {
    path: '/community',
    element: <Community />,
  },
  {
    path: '/community/:id',
    element: <CommunityDetail />,
  },
  {
    path: '/community/new',
    element: <CommunityNew />,
  },
  {
    path: '/report',
    element: <Report />,
  },
]);
