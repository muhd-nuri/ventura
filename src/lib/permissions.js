import { createAccessControl } from 'better-auth/plugins/access'
import {
  defaultStatements,
  adminAc,
  userAc,
} from 'better-auth/plugins/admin/access'

const statement = {
  ...defaultStatements,
  project: ['create', 'update', 'delete'],
}

export const ac = createAccessControl(statement) //access control

export const user = ac.newRole({
  ...userAc.statements,
  project: ['create', 'update'],
})

export const admin = ac.newRole({
  ...adminAc.statements,
  project: ['create', 'update'],
})

export const myCustomRole = ac.newRole({
  project: ['create', 'update', 'delete'],
  user: ['ban'],
  ...adminAc.statements,
})
