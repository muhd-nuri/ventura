'use client'

import { Button } from '@/components/ui/button'
import MasterUserDataTable from './master-user-data-table'

export default function MasterUserData() {
  return (
    <div>
      {/* Section Filter */}
      <div className='grid grid-cols-1 md:grid-cols-2'>
        <div>Filter</div>
        <div className='flex items-center justify-end'>
          <Button>Add</Button>
        </div>
      </div>

      {/* Section Table */}
      <div>
        <MasterUserDataTable />
      </div>
    </div>
  )
}
