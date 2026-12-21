const COLORS = {
BLUE: '#EFF6FF',
GREEN: '#F0FDF4',
YELLOW: '#FFFBEB',
PINK: '#FFF1F2',
GREY: '#F8FAFC',
}

const allowedColors = Object.keys(COLORS)

const defaultColor = COLORS.GREY

const userAccess = {
  user: 'user',
  password: '1234',
}

const adminAccess = {
  user: 'admin',
  password: '1234',
}

export { allowedColors, defaultColor, userAccess, adminAccess }
