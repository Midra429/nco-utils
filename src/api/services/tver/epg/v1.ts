import type * as EpgV1 from '@/types/api/tver/epg/v1'

import { logger } from '@/common/logger'

const API_BASE_URL = 'https://contents-api.tver.jp/contents/api/v1/epg'

function getCurrentDate() {
  const date = new Date()

  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')

  return `${year}/${month}/${day}`
}

function isResponseOk(json: EpgV1.Response): json is EpgV1.ResponseOk {
  return 'epg' in json
}

export interface EPGV1Params {
  date?: string
  type?: 'ota' | 'bs'
  area?: string
}

export async function epgV1(params: EPGV1Params): Promise<EpgV1.Epg | null> {
  const url = new URL(API_BASE_URL)

  url.searchParams.set('date', params.date ?? getCurrentDate())
  url.searchParams.set('type', params.type ?? 'ota')
  url.searchParams.set('area', params.area ?? '23')

  try {
    const res = await fetch(url, {
      headers: {
        'x-tver-platform-type': 'web',
      },
    })
    const json = (await res.json()) as EpgV1.Response

    if (!isResponseOk(json)) {
      throw new Error(`${json.code}: ${json.display_message}`)
    }

    return json.epg
  } catch (err) {
    logger.error('api/tver/epg/v1', err)
  }

  return null
}
