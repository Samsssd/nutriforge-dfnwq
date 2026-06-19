import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductDetailClient from "@/components/ProductDetailClient"

export default async function ProductDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 h-[70vh] w-[70vw] rounded-full bg-secondary/40 blur-3xl" />
        <div className="absolute -bottom-1/4 -right-1/4 h-[70vh] w-[70vw] rounded-full bg-muted/50 blur-3xl" />
        <div className="absolute left-1/3 top-1/3 h-[50vh] w-[50vw] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Header cartItemCount={0} />

      <main className="relative z-10 flex flex-1 flex-col">
        <ProductDetailClient slug={slug} />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
