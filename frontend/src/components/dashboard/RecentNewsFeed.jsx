import { useQuery } from '@tanstack/react-query'
import { getDashboard } from '../../services/api'
import { formatDateTime } from '../../utils/formatters'
import cx from '../../utils/cx'

const NewsItem = ({ item }) => (
  <div
    key={item.id}
    className="border-b last:border-0 border-gray-100 pb-3 last:pb-0"
  >
    <span
      className={cx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        item.category === 'technology' && 'bg-blue-100 text-blue-800',
        item.category === 'macro' && 'bg-green-100 text-green-800',
        item.category === 'crypto' && 'bg-yellow-100 text-yellow-800',
        item.category === 'market' && 'bg-cyan-100 text-cyan-800'
      )}
    >
      {item.category}
    </span>
    <div className="flex justify-between items-start mb-1"></div>
    <h4 className="text-sm font-medium text-gray-900 mb-1 hover:text-pulse-primary cursor-pointer transition-colors">
      {item.title}
    </h4>
    <p className="text-xs text-gray-500">
      {item.source} • {formatDateTime(item.timestamp)}
    </p>
  </div>
)

const RecentNewsFeed = () => {
  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboard,
    select: (res) => res.data.data,
  })

  const news = (data?.recentNews || []).slice(0, 5) // take top 5 news items

  return (
    <div className="bg-white p-6 rounded-lg shadow h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent News</h3>
      <div className="space-y-4">
        {news.map((item) => (
          <NewsItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default RecentNewsFeed
