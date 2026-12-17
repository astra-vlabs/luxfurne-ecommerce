import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BlogNews } from '../components/HomeSections'
import ProductRow from '../components/ProductRow'
import { blogPosts, products } from '../data'

export default function BlogPage() {
  const { postId } = useParams()
  const post = postId ? blogPosts.find((p) => p.id === postId) : null

  if (postId && !post) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-display text-[40px]">ARTICLE NOT FOUND</h1>
        <Link to="/blog" className="mt-4 inline-block rounded-full bg-lime px-7 py-3.5 font-medium">
          All Articles
        </Link>
      </div>
    )
  }

  if (post) {
    return (
      <article className="pt-8 sm:pt-12">
        <Link to="/blog" className="flex w-fit items-center gap-2 text-sm text-gray-500 hover:text-ink">
          <ArrowLeft size={15} /> All articles
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gray-400">
          {post.category} · {post.date} · {post.readTime}
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(30px,4vw,56px)] leading-[1.05] tracking-[0.01em]">
          {post.title.toUpperCase()}
        </h1>
        <div className="mt-8 overflow-hidden rounded-[28px]">
          <img src={post.img} alt={post.title} className="max-h-[480px] w-full object-cover" />
        </div>
        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-5">
          {post.body.map((para, i) => (
            <p key={i} className="text-[17px] leading-relaxed text-gray-600">
              {para}
            </p>
          ))}
        </div>
        <ProductRow
          title="SHOP THE STORY"
          products={products.slice(0, 3)}
          viewAllTo="/search"
        />
      </article>
    )
  }

  return (
    <div className="pt-8 sm:pt-12">
      <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">BLOG &amp; NEWS</h1>
      <p className="mt-2 max-w-xl text-[15px] text-gray-500">
        Interior design tips, furniture trends, buying guides and news from the Lifestyle Centre Furniture workshop.
      </p>
      <div className="-mt-6">
        <BlogNews />
      </div>
    </div>
  )
}
