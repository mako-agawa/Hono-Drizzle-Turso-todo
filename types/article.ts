export type User = {
  id: number
  name: string
  email: string
  interests: string
  createdAt: string
  updatedAt: string
}

export type Article = {
  id: number
  userId: number
  title: string
  content: string
  url: string
  isCompleted: boolean
  isFavorited: boolean
  isAiGenerated: boolean
  createdAt: string
  updatedAt: string
}

export type Tag = {
  id: number
  name: string
  createdAt: string
}

export type ArticleTag = {
  id: number
  articleId: number
  tagId: number
}

export type ArticleWithTags = Article & {
  tags: Tag[]
}
