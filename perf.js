require("dotenv").config()
const mongoose = require("mongoose")
const Product = require("./models/product")

const products =[
     {
      id: 1,
      image: "https://i.pinimg.com/736x/7b/f5/40/7bf540faf2929b90d1822de362b10980.jpg",
      name: "Libre Ysl",
      description: "A bold modern floral with lavender, orange blossom, and vanilla-musk warmth.",
      price: 155,
      category: "women"
    },
    {
      id: 2,
      image: "https://i.pinimg.com/1200x/1b/2c/62/1b2c6227de06090219c1612df39c636b.jpg",
      name: "Burberry Her London dream",
      description: "A bright, playful fruity-floral scent with red berries, citrus, and creamy musk.",
      price: 95,
      category: "women"
    },
    {
      id: 3,
      image: "https://i.pinimg.com/736x/bf/e7/a4/bfe7a4be0fcb61020a245ab67ab900b2.jpg",
      name: "My Way by Giorgio Armani",
      description: "A fresh luminous floral with citrus, white florals, and creamy musk-sandalwood.",
      price: 135,
      category: "women"
    },
    {
      id: 4,
      image: "https://i.pinimg.com/1200x/8b/6d/4c/8b6d4c2c64fb73bcc3214e836d480ed9.jpg",
      name: "Givenchy Irresistible",
      description: "A bright floral-fruity scent with pear, raspberry, rose, and creamy musk.",
      price: 120,
      category: "women"
    },
    {
      id: 1,
      image: "https://i.pinimg.com/736x/79/f7/db/79f7dbc6dd1106b9a5de4ccb93a0fff7.jpg",
      name: "Stronger With You by Giorgio Armani",
      description: "A warm gourmand spicy-woody scent with cinnamon, cardamom, vanilla, and chestnut.",
      price: 120,
      category: "men"
    },
    {
      id: 2,
      image: "https://i.pinimg.com/736x/56/ad/2e/56ad2e4627ee090375dfacc06b20d724.jpg",
      name: "Jean Paul Gaultier Le Mâle",
      description: "A classic fresh-oriental scent with mint, lavender, vanilla, cinnamon, and tonka bean.",
      price: 110,
      category: "men"
    },
    {
      id: 3,
      image: "https://i.pinimg.com/1200x/9a/bd/d3/9abdd31ce3afedbe2d525808573c0e56.jpg",
      name: "YSL Libre Elixir",
      description: "A rich amber-vanilla floral with orange blossom, rose, vanilla, and tonka bean.",
      price: 175,
      category: "men"
    },
    {
      id: 4,
      image: "https://i.pinimg.com/1200x/c4/5e/07/c45e0766f0fe62fdcf9fa8cc2cce1d40.jpg",
      name: "Bleu de Chanel",
      description: "A refined woody-aromatic scent with citrus, mint, ginger, jasmine, and warm woods.",
      price: 140,
      category: "men"
    },
     {
      id: 1,
      image: "https://i.pinimg.com/1200x/15/42/a9/1542a96e087f84b786552e37e0356a8a.jpg",
      name: "SI Georgio Armani",
      description: "A refined fragrance combining blackcurrant, florals, vanilla, and soft woody notes.",
      price: 174,
      category: "bestseller"
    },
    {
      id: 2,
      image: "https://i.pinimg.com/1200x/f1/ba/d4/f1bad4c880b823939a6a6fbcfc1a38fb.jpg",
      name: "Prada Paradoxe",
      description: "A bright floral-amber scent with neroli, citrus, amber, and musk.",
      price: 180,
      category: "bestseller"
    },
    {
      id: 3,
      image: "https://i.pinimg.com/736x/1d/19/7c/1d197c3d5957030ce74b05428af8d4d9.jpg",
      name: "The Most Wanted Azzaro",
      description: "A bold amber-woody spicy scent with ginger, sweet vanilla, and deep woods.",
      price: 150,
      category: "bestseller"
    },
    {
      id: 4,
      image: "https://i.pinimg.com/736x/65/d1/22/65d1228db9c33d32e5b7ec412d513ece.jpg",
      name: "Jean Paul Gaultier Le Mâle Elixir",
      description: "An intense aromatic vanilla fragrance with spicy cardamom, creamy vanilla, and a smooth woody-amber base.",
      price: 130,
      category: "bestseller"
    }




];

const loadData = async() => {
    try { 
        await mongoose.connect(process.env.DB_URI)
        console.log('Connected to DB')

        await Product.deleteMany()
        await Product.insertMany(products)
        
        process.exit()

    } catch (error) {
        console.error('Error data', error )
        process.exit(1)   
    }
}

loadData()