import type { TVerChannelId } from '@/types/api/constants'

export type Response = ResponseOk | ResponseError

export interface ResponseOk {
  epg: Epg
}

export interface ResponseError {
  api_version: string
  code: number
  display_message?: string
  request_id: string
}

export interface Epg {
  date: string
  type: Type
  area: string
  broadcasters: BroadcasterElement[]
  genre_colors: GenreColor[]
  viewable_dates: string[]
}

export type Type = 'ota' | 'bs'

export interface BroadcasterElement {
  broadcaster: Broadcaster
  programs: Program[]
}

export interface Broadcaster {
  id: TVerChannelId
  name: string
  short_name: string
}

export interface Program {
  series_title: string
  title: string
  start_at: string
  end_at: string
  ipg_genre_id: GenreId
  icons: Icon[]
}

export type GenreId =
  | ''
  | '0x0' // ニュース／報道
  | '0x1' // スポーツ
  | '0x2' // 情報／ワイドショー
  | '0x3' // ドラマ
  | '0x4' // 音楽
  | '0x5' // バラエティ
  | '0x6' // 映画
  | '0x7' // アニメ／特撮
  | '0x8' // ドキュメンタリー／教養
  | '0x9' // 劇場／公演
  | '0xA' // 趣味／教育
  | '0xB' // 福祉
  | '0xC' //
  | '0xD' //
  | '0xE' //
  | '0xF' // その他

export type Icon = 'new' | 'revival' | 'last'

export interface GenreColor {
  ipg_genre_id: GenreId
  name: string
  color: string
}
