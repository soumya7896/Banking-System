/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Transfers } from './components/Transfers';
import { AccountDetails } from './components/AccountDetails';
import { CardManagement } from './components/CardManagement';
import { AdjustLimits } from './components/AdjustLimits';
import { IssueCard } from './components/IssueCard';
import { View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'transfers':
        return <Transfers />;
      case 'account-details':
        return <AccountDetails />;
      case 'card-management':
        return <CardManagement onViewChange={setCurrentView} />;
      case 'adjust-limits':
        return <AdjustLimits onViewChange={setCurrentView} />;
      case 'issue-card':
        return <IssueCard onViewChange={setCurrentView} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}
