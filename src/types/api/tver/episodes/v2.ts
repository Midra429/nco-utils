export type Response = ResponseOk | ResponseError

export interface ResponseOk {
  episode: Episode
  season: Season
  series: Series
}

export interface ResponseError {
  api_version: string
  code: number
  display_message?: string
  request_id: string
}

export interface Episode {
  ads_enabled: boolean
  broadcast_date_label: string
  broadcast_provider_id: string
  can_preview: boolean
  close_at: string
  content_oaolflag: number
  copyright: string
  date_label?: string
  description: string
  duration: number
  end_at: string
  end_label: string
  episode_type: string
  genres: Genre[]
  horizontal_thumbnail_path: string
  id: string
  index_no: number
  is_available: boolean
  is_nhk: boolean
  is_subtitle: boolean
  like_count: number
  open_at: string
  player_metadata: PlayerMetadata
  preview_contents_duration: number
  preview_start_time: number
  production_provider: ProductionProvider
  share: Share
  staff: Staff[]
  start_at: string
  sub_genres: Genre[]
  svod: Svod[]
  talents: Talent[]
  title: string
  view_status: ViewStatus
}

export interface Genre {
  id: string
  name: string
}

export interface PlayerMetadata {
  episode_id: string
  is_allow_cast: boolean
  streaks: Streaks
  video: Video
}

export interface Streaks {
  media_id: string
  ovp_player_callback_id: string
  project_id: string
  video_ref_id: string
}

export interface Video {
  account_id: string
  channel_id: string
  player_id: string
  video_ref_id: string
}

export interface ProductionProvider {
  display_name: string
  id: number
  name: string
  short_name: string
}

export interface Share {
  text: string
  url: string
}

export interface Staff {
  job: Job
  name: string
}

export interface Job {
  created_at: string
  id: string
  name: string
  order_number: number
  updated_at: string
}

export interface Svod {
  name: string
  url: string
}

export interface Talent {
  genre1: string
  genre2: string
  genre3: TalentGenre3
  id: string
  name: string
  name_kana: string
  thumbnail_url: string
}

export type TalentGenre3 =
  | ''
  | 'タレント'
  | '女優'
  | '歌手'
  | '俳優'
  | '司会者・ＭＣ'

export interface ViewStatus {
  end_at: number
  start_at: number
}

export interface Season {
  id: string
  season_number: number
  title: string
}

export interface Series {
  description: string
  favorite_count: number
  horizontal_thumbnail_path: string
  id: string
  is_channel_default_series: boolean
  title: string
  title_kana: string
  version: number
}
