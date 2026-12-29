import { useLoaderData } from 'react-router';
import type { LoaderFunction, MetaFunction, LoaderFunctionArgs } from 'react-router';
import { getPageBySlug } from '~/utils/fetch'
import { renderCollection } from '~/classes/collectionPresenter'
import { ErrorBoundary } from './exhibits.$exhibitSlug'
import { extractMeta } from '~/classes/meta'

export const loader: LoaderFunction = async ({
  params,
  request,
}: LoaderFunctionArgs) => {
  let server_url = request.url
  let collection = await getPageBySlug('collections', params.collectionSlug)
  return { collection, server_url }
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  let collection = data?.collection
  if (!collection) {
    return [
      { title: 'GBH Open Vault' },
      {
        name: 'description',
        content: 'Special Collection from GBH Open Vault',
      },
    ]
  }
  return [
    { title: `${collection.title} | GBH Open Vault` },
    {
      name: 'description',
      content:
        collection?.meta?.search_description || 'GBH Open Vault Collection',
    },
    ...extractMeta(data.server_url, collection),
  ]
}

export default function Collection() {
  const { collection } = useLoaderData()
  return renderCollection(collection)
}

export { ErrorBoundary }
