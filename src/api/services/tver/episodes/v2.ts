import type * as EpisodesV2 from '@/types/api/tver/episodes/v2'

import { logger } from '@/common/logger'

const API_BASE_URL = 'https://contents-api.tver.jp/contents/api/v2/episodes/'

function isEpisodeId(id: string): boolean {
  return /^[a-z0-9]+$/.test(id)
}

function isResponseOk(
  json: EpisodesV2.Response
): json is EpisodesV2.ResponseOk {
  return 'episode' in json
}

export async function episodesV2(
  episodeId: string
): Promise<EpisodesV2.ResponseOk | null> {
  if (isEpisodeId(episodeId)) {
    const url = new URL(episodeId, API_BASE_URL)

    try {
      const res = await fetch(url, {
        headers: {
          'x-tver-platform-type': 'web',
        },
      })
      const json = (await res.json()) as EpisodesV2.Response

      if (!isResponseOk(json)) {
        throw new Error(`${json.code}: ${json.display_message}`)
      }

      return json
    } catch (err) {
      logger.error('api/tver/episodes/v2', err)
    }
  }

  return null
}
