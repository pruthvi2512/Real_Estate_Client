import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Card, Button, Input } from '@/components/ui'
import { propertySchema } from '@/features/property/propertySchemas'
import { useCreatePropertyMutation } from '@/features/property/propertyApi'

function CreateListingPage() {
  const [createProperty, { isLoading }] = useCreatePropertyMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: '',
      description: '',
      price: '',
      location: '',
      bedrooms: 0,
      bathrooms: 0,
      area: '',
    },
  })

  const onSubmit = async (values) => {
    try {
      await createProperty(values).unwrap()
      toast.success('Property listing created!')
      reset()
    } catch (error) {
      toast.error(error?.data?.message || 'Failed to create listing')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Create Listing</h1>
      <Card className="mt-6 max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Title"
            error={errors.title?.message}
            {...register('title')}
          />
          <div>
            <label
              htmlFor="description"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Price"
              type="number"
              error={errors.price?.message}
              {...register('price')}
            />
            <Input
              label="Location"
              error={errors.location?.message}
              {...register('location')}
            />
            <Input
              label="Bedrooms"
              type="number"
              error={errors.bedrooms?.message}
              {...register('bedrooms')}
            />
            <Input
              label="Bathrooms"
              type="number"
              error={errors.bedrooms?.message}
              {...register('bathrooms')}
            />
            <Input
              label="Area (sq ft)"
              type="number"
              error={errors.area?.message}
              {...register('area')}
            />
          </div>
          <Button type="submit" isLoading={isLoading}>
            Publish Listing
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default CreateListingPage
