// Dashboard Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure
import ActiveAlertsSummary from '../components/dashboard/ActiveAlertsSummary'
import PortfolioSummaryCard from '../components/dashboard/PortfolioSummaryCard'
import RecentNewsFeed from '../components/dashboard/RecentNewsFeed'
import TopGainersAndLosers from '../components/dashboard/TopGainersAndLosers'

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <PortfolioSummaryCard />
      <TopGainersAndLosers />
      <RecentNewsFeed />
      <ActiveAlertsSummary />
    </div>
  )
}

export default Dashboard
