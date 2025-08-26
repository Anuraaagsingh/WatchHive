export default async function handler(req, res) {
  const { query } = req.query
  const apiKey = process.env.OMDB_API_KEY

  const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
  const data = await response.json()

  res.status(200).json(data)
}
