import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { logout as logoutAction } from '@/features/auth/authSlice'
import { useLogoutMutation } from '@/features/auth/authApi'
import { ROLE_HOME_MAP } from '@/routes/routeConstants'
import useAppDispatch from './useAppDispatch'
import useAppSelector from './useAppSelector'

const useAuth = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const auth = useAppSelector((state) => state.auth)
  const [logoutRequest] = useLogoutMutation()

  const logout = useCallback(async () => {
    try {
      await logoutRequest().unwrap()
    } catch {
      // Proceed with local logout even if API call fails
    } finally {
      dispatch(logoutAction())
      toast.success('Logged out successfully')
      navigate('/login', { replace: true })
    }
  }, [dispatch, logoutRequest, navigate])

  const redirectToRoleHome = useCallback(() => {
    const home = ROLE_HOME_MAP[auth.user?.role]
    if (home) navigate(home, { replace: true })
  }, [auth.user?.role, navigate])

  return {
    ...auth,
    logout,
    redirectToRoleHome,
  }
}

export default useAuth
