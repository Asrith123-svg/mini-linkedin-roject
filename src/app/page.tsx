'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPosts } from '@/lib/api';
import type { Post } from '@/types';
import { CreatePost } from '@/components/posts/CreatePost';
import { PostCard } from '@/components/posts/PostCard';
import { PostCardSkeleton } from '@/components/posts/PostCardSkeleton';

export default function Home() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    getPosts().then(posts => {
      setPosts(posts);
      setLoading(false);
    });
  }, []);

  if (authLoading || !user) {
    return (
      <div className="space-y-4">
        <PostCardSkeleton />
        <PostCardSkeleton />
        <PostCardSkeleton />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <CreatePost />
      <div className="mt-8 space-y-4">
        {loading ? (
           <div className="space-y-4">
            <PostCardSkeleton />
            <PostCardSkeleton />
          </div>
        ) : posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="text-center text-muted-foreground py-10">
            No posts yet. Be the first to share something!
          </div>
        )}
      </div>
    </div>
  );
}
