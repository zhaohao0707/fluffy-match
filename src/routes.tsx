import PetLinkGame from './pages/PetLinkGame';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '萌宠连连看',
    path: '/',
    element: <PetLinkGame />
  }
];

export default routes;