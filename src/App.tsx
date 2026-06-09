import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: number
  title: string
  description: string
  thumbnail: string
  price: number
  rating: number
  stock: number
  brand?: string
  category: string
  discountPercentage: number
}

type ProductsResponse = {
  products: Product[]
  total: number
  skip: number
  limit: number
}

type RequestStatus = 'loading' | 'success' | 'error'

const productsEndpoint =
  'https://dummyjson.com/products?limit=8&select=id,title,description,thumbnail,price,rating,stock,brand,category,discountPercentage'

const interestTags = ['Product design', 'Market research', 'Launch planning']

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

function ProductSkeleton() {
  return (
    <article className="product-card product-card--loading" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-stack">
        <div className="skeleton skeleton-line skeleton-line--short" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line skeleton-line--medium" />
      </div>
    </article>
  )
}

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [totalProducts, setTotalProducts] = useState(0)
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const response = await fetch(productsEndpoint, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`DummyJSON responded with ${response.status}`)
        }

        const data = (await response.json()) as ProductsResponse
        setProducts(data.products ?? [])
        setTotalProducts(data.total ?? 0)
        setStatus('success')
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setStatus('error')
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'The product preview could not be loaded.',
        )
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [retryCount])

  const averageRating = useMemo(() => {
    if (products.length === 0) {
      return '0.0'
    }

    const totalRating = products.reduce((total, product) => total + product.rating, 0)
    return (totalRating / products.length).toFixed(1)
  }, [products])

  const topCategories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))).slice(0, 3),
    [products],
  )

  const featuredProduct = products[0]
  const hasEmptyState = status === 'success' && products.length === 0

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="Wire Market home">
          <span className="brand-mark">W</span>
          <span>Wire Market</span>
        </a>

        <div className="nav-links" aria-label="Page sections">
          <a href="#products">Products</a>
          <a href="#insights">Insights</a>
          <a href="#sign-in">Sign in</a>
        </div>
      </nav>

      <section className="auth-layout" aria-label="Authentication example">
        <section className="auth-panel" id="sign-in">
          <p className="eyebrow">Authentication</p>
          <h1>Welcome back to your buyer desk.</h1>
          <p className="intro-copy">
            Sign in to review live product signals, compare new inventory, and keep
            your shortlist moving.
          </p>

          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              <span>Email address</span>
              <input type="email" name="email" placeholder="dakota@example.com" />
            </label>

            <label>
              <span>Password</span>
              <input type="password" name="password" placeholder="Enter password" />
            </label>

            <div className="form-row">
              <label className="checkbox-label">
                <input type="checkbox" name="remember" />
                <span>Remember me</span>
              </label>
              <a href="#reset">Forgot password?</a>
            </div>

            <button className="primary-button" type="submit">
              Sign in
            </button>
          </form>

          <div className="divider">
            <span>or continue with</span>
          </div>

          <div className="social-actions">
            <button type="button">Google</button>
            <button type="button">SSO</button>
          </div>

          <p className="signup-copy">
            New here? <a href="#create-account">Create an account</a>
          </p>
        </section>

        <section className="data-panel" id="products" aria-live="polite">
          <div className="panel-header">
            <div>
              <p className="eyebrow">DummyJSON products</p>
              <h2>Live market preview</h2>
            </div>
            <button
              className="ghost-button"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Refresh
            </button>
          </div>

          <div className="stats-grid" id="insights">
            <div>
              <span className="stat-value">{totalProducts}</span>
              <span className="stat-label">Catalog items</span>
            </div>
            <div>
              <span className="stat-value">{products.length}</span>
              <span className="stat-label">Previewed</span>
            </div>
            <div>
              <span className="stat-value">{averageRating}</span>
              <span className="stat-label">Avg. rating</span>
            </div>
          </div>

          {status === 'loading' && (
            <div className="product-grid" aria-label="Loading products">
              {Array.from({ length: 4 }, (_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          )}

          {status === 'error' && (
            <div className="state-panel" role="alert">
              <h3>Product data did not load.</h3>
              <p>{errorMessage}</p>
              <button
                className="primary-button primary-button--compact"
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
              >
                Try again
              </button>
            </div>
          )}

          {hasEmptyState && (
            <div className="state-panel">
              <h3>No products returned.</h3>
              <p>The preview is ready, but DummyJSON did not send product records.</p>
            </div>
          )}

          {status === 'success' && products.length > 0 && (
            <>
              <article className="featured-card">
                <div className="featured-copy">
                  <p className="tag">Featured signal</p>
                  <h3>{featuredProduct.title}</h3>
                  <p>{featuredProduct.description}</p>
                </div>
                <div className="featured-media">
                  <img src={featuredProduct.thumbnail} alt={featuredProduct.title} />
                  <span>{formatCurrency(featuredProduct.price)}</span>
                </div>
              </article>

              <div className="category-row" aria-label="Top categories">
                {topCategories.map((category) => (
                  <span key={category}>{category}</span>
                ))}
              </div>

              <div className="product-grid">
                {products.slice(1).map((product) => (
                  <article className="product-card" key={product.id}>
                    <img src={product.thumbnail} alt={product.title} />
                    <div>
                      <p className="product-category">{product.category}</p>
                      <h3>{product.title}</h3>
                      <p className="product-meta">
                        {formatCurrency(product.price)} · {product.rating.toFixed(1)} rating
                      </p>
                      <p className="product-stock">{product.stock} in stock</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </section>

      <section className="interest-strip" aria-label="Suggested workspaces">
        {interestTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </section>
    </main>
  )
}

export default App
