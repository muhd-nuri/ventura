import { ChartAreaInteractive } from './_components/chart-interactive'

export default async function page() {
  return (
    <div className='flex flex-col gap-4 py-4 px-4 lg:px-6 md:gap-6 md:py-6'>
      <h1>Admin</h1>

      <div className='grid grid-cols-1'>
        <ChartAreaInteractive />
      </div>
    </div>
  )
}
