const express = require("express")

const app = express()
const PORT = process.env.PORT || 3000

app.set("json spaces", 2)

const quotes = [
  {
    quote: "Omong itu murah. Tunjukkan kodenya.",
    author: "Linus Torvalds",
    category: "programming"
  },
  {
    quote: "Program dibuat untuk dibaca manusia, baru kemudian dijalankan mesin.",
    author: "Harold Abelson",
    category: "programming"
  },
  {
    quote: "Komputer hebat mengikuti instruksi, bukan memahami pikiran.",
    author: "Donald Knuth",
    category: "technology"
  },
  {
    quote: "Pertama selesaikan masalahnya, lalu tulis kodenya.",
    author: "John Johnson",
    category: "coding"
  },
  {
    quote: "Pengalaman adalah nama yang diberikan orang pada kesalahannya.",
    author: "Oscar Wilde",
    category: "life"
  },
  {
    quote: "Kesederhanaan adalah jiwa dari efisiensi.",
    author: "Austin Freeman",
    category: "programming"
  },
  {
    quote: "Kode yang buruk bisa berjalan. Kode yang baik bisa dipahami.",
    author: "Martin Fowler",
    category: "coding"
  },
  {
    quote: "Jika debugging adalah proses menghapus bug, maka coding adalah proses membuat bug.",
    author: "Edsger Dijkstra",
    category: "debugging"
  },
  {
    quote: "Software hebat dibangun oleh orang yang peduli pada detail kecil.",
    author: "Steve Jobs",
    category: "technology"
  },
  {
    quote: "Teknologi hanyalah alat. Manusialah yang membuatnya berarti.",
    author: "Bill Gates",
    category: "technology"
  },
  {
    quote: "Belajar menulis program memperluas cara berpikir.",
    author: "Steve Wozniak",
    category: "programming"
  },
  {
    quote: "Kadang solusi terbaik adalah menghapus setengah kode.",
    author: "Ken Thompson",
    category: "coding"
  },
  {
    quote: "Orang malas justru sering menemukan cara paling efisien.",
    author: "Bill Gates",
    category: "motivation"
  },
  {
    quote: "Satu-satunya cara belajar bahasa pemrograman baru adalah dengan memakainya.",
    author: "Dennis Ritchie",
    category: "learning"
  },
  {
    quote: "Kecerdasan adalah kemampuan beradaptasi dengan perubahan.",
    author: "Stephen Hawking",
    category: "life"
  },
  {
    quote: "Programmer hebat bukan yang hafal syntax, tapi yang paham logika.",
    author: "Guido van Rossum",
    category: "programming"
  },
  {
    quote: "Data adalah bahan bakar dunia digital.",
    author: "Sundar Pichai",
    category: "technology"
  },
  {
    quote: "Kadang error muncul cuma untuk mengingatkan bahwa hidup tidak pernah stabil.",
    author: "Taka",
    category: "debugging"
  },
  {
    quote: "Keamanan terbaik adalah tidak pernah percaya input pengguna.",
    author: "Bruce Schneier",
    category: "security"
  },
  {
    quote: "Teknologi bergerak cepat. Dokumentasi bergerak seperti kura-kura cedera.",
    author: "Programmer Dunia",
    category: "funny"
  }
]

// HOME
app.get("/", (req, res) => {
  res.json({
    status: true,
    creator: "Taka",
    message: "API Quote Programmer Indonesia",
    endpoints: {
      random: "/quote/random",
      all: "/quote/all",
      author: "/quote/author/:name",
      category: "/quote/category/:category",
      search: "/quote/search/:query"
    }
  })
})

// RANDOM QUOTE
app.get("/quote/random", (req, res) => {
  const random = quotes[Math.floor(Math.random() * quotes.length)]

  res.json({
    status: true,
    result: random
  })
})

// ALL QUOTES
app.get("/quote/all", (req, res) => {
  res.json({
    status: true,
    total: quotes.length,
    result: quotes
  })
})

// SEARCH AUTHOR
app.get("/quote/author/:name", (req, res) => {
  const name = req.params.name.toLowerCase()

  const result = quotes.filter(q =>
    q.author.toLowerCase().includes(name)
  )

  if (!result.length) {
    return res.status(404).json({
      status: false,
      message: "Author tidak ditemukan"
    })
  }

  res.json({
    status: true,
    total: result.length,
    result
  })
})

// SEARCH CATEGORY
app.get("/quote/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase()

  const result = quotes.filter(q =>
    q.category.toLowerCase().includes(category)
  )

  if (!result.length) {
    return res.status(404).json({
      status: false,
      message: "Kategori tidak ditemukan"
    })
  }

  res.json({
    status: true,
    total: result.length,
    result
  })
})

// SEARCH QUOTE
app.get("/quote/search/:query", (req, res) => {
  const query = req.params.query.toLowerCase()

  const result = quotes.filter(q =>
    q.quote.toLowerCase().includes(query)
  )

  if (!result.length) {
    return res.status(404).json({
      status: false,
      message: "Quote tidak ditemukan"
    })
  }

  res.json({
    status: true,
    total: result.length,
    result
  })
})

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: "Endpoint tidak ditemukan"
  })
})

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})