export type Format = 'builderid' | 'pfpframe'

export interface PhotoData {
  file: File
  preview: string
  width: number
  height: number
}

export interface FormData {
  name: string
  stack: string
  title: string
}

export interface Position {
  zoom: number
  x: number
  y: number
}
