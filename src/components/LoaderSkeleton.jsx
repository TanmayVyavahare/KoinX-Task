import React from 'react'

export default function LoaderSkeleton() {
  return (
    <div className="mt-6 space-y-4">
      <div className="h-36 bg-gray-800 rounded-md animate-pulse" />
      <div className="h-48 bg-gray-800 rounded-md animate-pulse" />
      <div className="h-64 bg-gray-800 rounded-md animate-pulse" />
    </div>
  )
}
