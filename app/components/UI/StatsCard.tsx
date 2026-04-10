import Image from "next/image"

interface StatsCardProps {
  label: string
  count: number
}

const StatsCard = ({ label, count }: StatsCardProps) => {
  return (
    <div className='rounded-2xl bg-blue-200 p-4 flex-1 min-w-3.5'>
      {/* <div className='flex justify-between items-center mb-2'>
        <span className='bg-white rounded-md px-2 py-1 text-[10px]'>
          2025/26
        </span>
        more
      </div> */}

      <h2 className='text-2xl font-semibold mb-2'>{count}</h2>

      <h4 className='capitalize font-medium text-gray-900'>{label}</h4>
    </div>
  )
}

export default StatsCard
