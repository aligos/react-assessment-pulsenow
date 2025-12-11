import { useQuery } from '@tanstack/react-query'
import { getPortfolio } from '../../services/api'
import { formatCurrency, formatPercentage } from '../../utils/formatters'
import cx from '../../utils/cx'

const PortfolioSummaryCard = () => {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ['portfolio-summary'],
    queryFn: getPortfolio,
    select: (res) => res.data.data,
  })

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-gray-500 text-sm font-medium tracking-wide">
        Total Portfolio Value
      </h2>
      <div className="mt-2 items-baseline">
        {isLoading && (
          <span className="text-4xl font-extrabold tracking-tight text-gray-900">
            Loading...
          </span>
        )}

        {/* To test the error, try to disable backend */}
        {error && (
          <span className="text-4xl font-extrabold tracking-tight text-red-500">
            {/* custom error message */}
            Error while loading data...
            {/* refresh button */}
            <button
              className="ml-2 text-gray-500"
              onClick={refetch}
              aria-label="refresh"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
                />
              </svg>
            </button>
          </span>
        )}

        {data && (
          <>
            <span className="text-4xl font-extrabold tracking-tight text-gray-900">
              {formatCurrency(data.totalValue)}
            </span>
            <div className="mt-2">
              <span
                className={cx(
                  'font-semibold',
                  data.totalChange >= 0 ? 'text-green-500' : 'text-red-500'
                )}
              >
                {data.totalChange >= 0 ? '+' : ''}
                {formatCurrency(data.totalChange)} (
                {formatPercentage(data.totalChangePercent)})
              </span>

              <span className="text-gray-500 ml-1">in past 24 hours</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default PortfolioSummaryCard
