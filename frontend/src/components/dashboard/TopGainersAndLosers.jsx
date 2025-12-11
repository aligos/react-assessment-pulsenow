import { useQuery } from '@tanstack/react-query'
import { getDashboard } from '../../services/api'
import { formatCurrency, formatPercentage } from '../../utils/formatters'
import cx from '../../utils/cx'

// Can be crypto or stock asset
const AssetItem = ({ item }) => {
  const isGaining = item.changePercent >= 0

  return (
    <div className="flex-col justify-between items-center py-2 px-3 border border-size-2 border-solid border-gray-300 rounded-md min-w-40">
      <div>
        <p className="font-medium text-md text-gray-600">{item.name}</p>
        <p className="font-medium text-xs text-gray-500">{item.symbol}</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800">
          {formatCurrency(item.currentPrice)}
        </p>
        <p
          className={cx(
            'flex items-center text-md font-bold',
            isGaining ? 'text-green-500' : 'text-red-500'
          )}
        >
          {isGaining ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 18.75 7.5-7.5 7.5 7.5"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 7.5-7.5 7.5 7.5"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5"
              />
            </svg>
          )}
          {formatPercentage(item.changePercent)}
        </p>
      </div>
    </div>
  )
}

const TopGainersAndLosers = () => {
  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboard,
    select: (res) => res.data.data,
  })

  const gainers = (data?.topGainers || []).slice(0, 3) // take top 3 gainers
  const losers = (data?.topLosers || []).slice(0, 3) // take top 3 losers

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Top Gainers
        </h3>
        <div className="flex flex-row gap-4 overflow-x-auto">
          {gainers.map((item) => (
            <AssetItem key={item.symbol} item={item} />
          ))}
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Losers</h3>
        <div className="flex flex-row gap-4 overflow-x-auto">
          {losers.map((item) => (
            <AssetItem key={item.symbol} item={item} />
          ))}
        </div>
      </div>
    </>
  )
}

export default TopGainersAndLosers
