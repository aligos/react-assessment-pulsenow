import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCrypto, getStocks } from '../../services/api'
import FilterButton from './FilterButton'
import AssetsTable from './AssetsTable'

const AssetsList = () => {
  const [filter, setFilter] = useState('all') // 'all', 'stock', 'crypto'

  const { data: cryptoAssets } = useQuery({
    queryKey: ['crypto'],
    queryFn: getCrypto,
    select: (res) =>
      (res.data ?? []).map((item) => ({ ...item, type: 'crypto' })),
    initialData: [],
  })

  const { data: stockAssets } = useQuery({
    queryKey: ['stocks'],
    queryFn: getStocks,
    select: (res) =>
      (res.data ?? []).map((item) => ({ ...item, type: 'stock' })),
    initialData: [],
  })

  const assets = useMemo(() => {
    if (filter === 'all') return [...stockAssets, ...cryptoAssets]

    if (filter === 'stock') return stockAssets

    if (filter === 'crypto') return cryptoAssets

    return []
  }, [cryptoAssets, stockAssets, filter])

  return (
    <div>
      <div className="flex justify-center w-full mb-4" role="group">
        <FilterButton
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          All
        </FilterButton>
        <FilterButton
          active={filter === 'stock'}
          onClick={() => setFilter('stock')}
        >
          Stocks only
        </FilterButton>
        <FilterButton
          active={filter === 'crypto'}
          onClick={() => setFilter('crypto')}
        >
          Crypto only
        </FilterButton>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {assets.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No assets found matching your criteria.
          </div>
        ) : (
          <AssetsTable assets={assets} />
        )}
      </div>
    </div>
  )
}

export default AssetsList
