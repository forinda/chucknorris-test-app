export type JokeModel = {
  "categories": string[],
  "created_at": string,
  "icon_url": string,
  "id": string,
  "updated_at": string,
  "url": string,
  "value": string
}

export type JokeSearchResponse = {
  "total": number,
  "result": JokeModel[]
}

