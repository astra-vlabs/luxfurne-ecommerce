import Hero from '../components/Hero'
import Brands from '../components/Brands'
import Featured from '../components/Featured'
import Banner from '../components/Banner'
import Categories from '../components/Categories'
import Collections from '../components/Collections'
import Showcase from '../components/Showcase'
import {
  BlogNews,
  Bundles,
  FlashOffers,
  Inspiration,
  RecentlyViewedRow,
  RecommendedRow,
  Trending,
} from '../components/HomeSections'
import ProductRow from '../components/ProductRow'
import { products } from '../data'

const newArrivals = [...products]
  .sort((a, b) => +new Date(b.addedAt) - +new Date(a.addedAt))
  .slice(0, 3)
const bestSellers = products.filter((p) => p.tags.includes('bestseller')).slice(0, 3)
const favorites = [...products]
  .filter((p) => p.tags.includes('favorite'))
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Featured />
      <FlashOffers />
      <Banner />
      <Bundles />
      <Categories />
      <Trending />
      <Collections />
      <ProductRow
        title="NEW ARRIVALS"
        subtitle="The latest additions to the collection — fresh from the workshop."
        products={newArrivals}
        viewAllTo="/search?sort=newest"
      />
      <ProductRow
        title="BEST SELLERS"
        subtitle="The pieces our customers keep coming back for."
        products={bestSellers}
        viewAllTo="/search?sort=bestselling"
      />
      <Inspiration />
      <RecommendedRow />
      <ProductRow
        title="CUSTOMER FAVORITES"
        subtitle="Highest rated by verified buyers."
        products={favorites}
        viewAllTo="/search?sort=rating"
      />
      <RecentlyViewedRow />
      <Showcase />
      <BlogNews />
    </>
  )
}
