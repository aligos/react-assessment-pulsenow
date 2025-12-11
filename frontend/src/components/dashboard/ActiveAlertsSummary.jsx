import { useQuery } from '@tanstack/react-query'
import { getDashboard } from '../../services/api'
import { formatDateTime } from '../../utils/formatters'
import cx from '../../utils/cx'
import { ALERT_SEVERITY_COLORS } from '../../utils/constants'

const AlertItem = ({ alert }) => (
  <div className="flex items-start space-x-3 border-b last:border-0 border-gray-100 pb-3 last:pb-0">
    <div className="flex-1 min-w-0">
      <p className="text-sm text-gray-900">{alert.message}</p>
      <p className="text-xs text-gray-500 mt-0.5">
        <span
          className={cx(
            'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize mr-2',
            ALERT_SEVERITY_COLORS[alert.severity] || ALERT_SEVERITY_COLORS.low
          )}
        >
          {alert.severity}
        </span>
        {formatDateTime(alert.timestamp)}
      </p>
    </div>
  </div>
)

const ActiveAlertsSummary = () => {
  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboard,
    select: (res) => res.data.data,
  })

  const activeAlerts = (data?.activeAlerts || []).slice(0, 5) // take top 5 activeAlerts items

  return (
    <div className="bg-white p-6 rounded-lg shadow h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Active Alerts
      </h3>
      <div className="space-y-4">
        {activeAlerts.map((alert) => {
          return <AlertItem key={alert.id} alert={alert} />
        })}
      </div>
    </div>
  )
}

export default ActiveAlertsSummary
