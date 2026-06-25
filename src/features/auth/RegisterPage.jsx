import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Input } from '@/components/ui'
import { registerSchema } from '@/features/auth/authSchemas'
import { setCredentials } from '@/features/auth/authSlice'
import { useRegisterMutation } from '@/features/auth/authApi'
import { ROLE_HOME_MAP, ROUTES, USER_ROLES } from '@/routes/routeConstants'
import { useAppDispatch } from '@/hooks'

function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [registerUser, { isLoading }] = useRegisterMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: USER_ROLES.BUYER,
    },
  })

  const onSubmit = async (values) => {
    const payload = { ...values }
    delete payload.confirmPassword

    try {
      const response = await registerUser(payload).unwrap()
      dispatch(setCredentials(response))
      toast.success('Account created successfully!')

      const redirectTo = ROLE_HOME_MAP[response.user?.role] || ROUTES.HOME
      navigate(redirectTo, { replace: true })
    } catch (error) {
      toast.error(error?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <Card.Header>
          <Card.Title>Create your account</Card.Title>
        </Card.Header>
        <Card.Content>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              autoComplete="name"
              error={errors.name?.message}
              {...register('name')}
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <div>
              <label
                htmlFor="role"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                I am a
              </label>
              <select
                id="role"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                {...register('role')}
              >
                <option value={USER_ROLES.BUYER}>Buyer</option>
                <option value={USER_ROLES.SELLER}>Seller</option>
              </select>
              {errors.role && (
                <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Create Account
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to={ROUTES.LOGIN}
              className="font-medium text-primary-600 hover:text-primary-700"
            >
              Sign in
            </Link>
          </p>
        </Card.Content>
      </Card>
    </div>
  )
}

export default RegisterPage
