import { historyRouter } from 'react-instantsearch-core'
import type { UiState } from 'react-instantsearch-core'

type RouteState = {
  q?: string
  p?: number
  types?: string[]
  featured?: boolean
  sort?: string
  perPage?: number
  'gbh-series'?: any
}

export const stateToRoute = (uiState: UiState): RouteState => {
  console.log('stateToRoute', uiState)

  let ovIndexName = window.ENV.ES_OV_INDEX
  let gbhSeriesIndexName = window.ENV.GBH_INDEX

  if (!uiState[ovIndexName] || !uiState[gbhSeriesIndexName]) {
    return {}
  }

  let wagtail = uiState[ovIndexName]
  let gbh = uiState[gbhSeriesIndexName]
  return {
    q: wagtail.query,
    p: wagtail.page,
    types: wagtail.refinementList?.content_type,
    featured: wagtail.toggle?.featured,
    sort: wagtail.sortBy,
    perPage: wagtail.hitsPerPage,
    [gbhSeriesIndexName]: {
      page: gbh?.page,
      sort: gbh?.sortBy,
    },
  }
}

export const routeToState = (routeState: RouteState): UiState => {
  console.log('routeToState', routeState)

  let ovIndexName = window.ENV.ES_OV_INDEX
  let gbhSeriesIndexName = window.ENV.GBH_INDEX

  return {
    [ovIndexName]: {
      query: routeState.q,
      page: routeState.p,
      refinementList: { content_type: routeState.types },
      toggle: { featured: routeState.featured ? true : undefined },
      sortBy: routeState.sort,
      hitsPerPage: routeState.perPage,
    },
    [gbhSeriesIndexName]: routeState[gbhSeriesIndexName],
  }
}

export const Router = (serverUrl: URL) =>
  historyRouter({
    getLocation() {
      if (typeof window === 'undefined') {
        return new URL(serverUrl!) as unknown as Location
      }
      return window.location
    },

    windowTitle(routeState) {
      const hash = window.location.hash
      // console.log('windowTitle', routeState, hash)
      let title
      switch (hash) {
        case '#gbh':
          title = 'Search GBH Series'
          break
        case '#aapb':
          title = 'Search American Archive'
          break
        case '#help':
          title = 'Search Help'
          break
        default:
          title = 'Search Open Vault'
      }

      if (!routeState.q) {
        return title
      }

      return `${routeState.q} | ${title}`
    },

    cleanUrlOnDispose: false,
  })
