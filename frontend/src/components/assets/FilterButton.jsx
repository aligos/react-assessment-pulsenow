import cx from '../../utils/cx'

const FilterButton = ({ active, onClick, children }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'px-4 py-2 text-sm font-medium border border-gray-300 hover:bg-blue-100 hover:text-blue-700',
        'first:rounded-l-full last:rounded-r-full',
        active ? 'bg-blue-100 text-blue-700' : 'bg-white text-gray-900'
      )}
    >
      {children}
    </button>
  )
}

export default FilterButton
