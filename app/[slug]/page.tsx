'use client'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Products } from '@/data/Products'
import { use } from 'react'

// Generate static params for all products
export async function generateStaticParams() {
  return Products.map((_, index) => ({
    slug: index.toString(),
  }))
}

// Loading component
export function Loading() {
  return (
    <div className="animate-pulse text-white grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
      <div className="bg-gray-700 h-[400px] rounded-lg" />
      <div className="space-y-4">
        <div className="h-8 bg-gray-700 rounded w-3/4" />
        <div className="h-6 bg-gray-700 rounded w-1/2" />
        <div className="h-6 bg-gray-700 rounded w-1/4" />
      </div>
    </div>
  )
}

export default function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = use(params)
  const productIndex = parseInt(resolvedParams.slug)
  
  // Validate product exists
  if (isNaN(productIndex) || productIndex < 0 || productIndex >= Products.length) {
    notFound()
  }

  const product = Products[productIndex]

  return (
    <div className="text-white grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
      <div className="relative aspect-square">
        <Image
          src={`/assets/${product.image}.webp`}
          alt={product.name}
          fill
          className="object-cover rounded-lg"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-xl text-gray-300">Color: {product.color}</p>
        </div>
        <p className="text-2xl font-semibold">£{product.price}.00</p>
        
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Size</h2>
          <div className="flex gap-2">
            {['S', 'M', 'L', 'XL'].map((size) => (
              <button
                key={size}
                className="px-4 py-2 border border-gray-600 rounded hover:border-white transition-colors"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  )
}