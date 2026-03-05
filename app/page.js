'use client'

import { useState } from "react"

export default function Page() {
  const [data, setData] = useState(null);

  const fetchPost = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/2/posts`);
    const result = await res.json();
    setData(result);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center p-6">
      
      <h1 className="text-4xl font-extrabold mb-6">User 2 Posts</h1>

      <button 
        onClick={fetchPost} 
        className="mb-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-semibold"
      >
        Fetch Posts
      </button>

      {!data ? (
        <p className="text-gray-400">No posts yet. Click the button above to fetch.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl">
          {data.map(post => (
            <div 
              key={post.id} 
              className="bg-gray-800 p-5 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-300">{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}