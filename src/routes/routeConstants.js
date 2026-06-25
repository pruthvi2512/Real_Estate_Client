export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PROPERTIES: '/properties',
  PROPERTY_DETAIL: '/properties/:id',

  BUYER: {
    ROOT: '/buyer',
    DASHBOARD: '/buyer/dashboard',
    SAVED: '/buyer/saved',
    INQUIRIES: '/buyer/inquiries',
  },

  SELLER: {
    ROOT: '/seller',
    DASHBOARD: '/seller/dashboard',
    LISTINGS: '/seller/listings',
    CREATE_LISTING: '/seller/listings/create',
    EDIT_LISTING: '/seller/listings/:id/edit',
  },

  ADMIN: {
    ROOT: '/admin',
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    PROPERTIES: '/admin/properties',
    REPORTS: '/admin/reports',
  },

  NOT_FOUND: '*',
}

export const USER_ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  ADMIN: 'admin',
}

export const ROLE_HOME_MAP = {
  [USER_ROLES.BUYER]: ROUTES.BUYER.DASHBOARD,
  [USER_ROLES.SELLER]: ROUTES.SELLER.DASHBOARD,
  [USER_ROLES.ADMIN]: ROUTES.ADMIN.DASHBOARD,
}
