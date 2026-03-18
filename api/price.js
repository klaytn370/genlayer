export default async function handler(req, res) {

  const { symbol } = req.query

  if(!symbol){
    return res.status(400).json({
      error: "symbol required (btc, eth, sol)"
    })
  }

  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  )

  const data = await response.json()

  const coin = data.find(
    c => c.symbol.toLowerCase() === symbol.toLowerCase()
  )

  if(!coin){
    return res.status(404).json({
      error: "coin not found"
    })
  }

  res.json({
    name: coin.name,
    symbol: coin.symbol,
    price_usd: coin.current_price,
    market_cap: coin.market_cap,
    volume_24h: coin.total_volume,
    change_24h: coin.price_change_percentage_24h
  })
}
