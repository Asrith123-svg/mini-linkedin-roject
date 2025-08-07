'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProfile, getUserPosts } from '@/lib/api';

// Remove Firebase AuthContext
import type { Post, UserProfile } from '@/types';
import { PostCard } from '@/components/posts/PostCard';
import { PostCardSkeleton } from '@/components/posts/PostCardSkeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.userId as string;
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [profileLoading, setProfileLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [profileLoading, setProfileLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  
  const getInitials = (name: string) => {
    return name?.split(' ').map((n) => n[0]).join('') || '';
  };

  // Optionally, check for JWT token in localStorage for auth
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  useEffect(() => {
    if (userId) {
      getProfile(userId).then(profile => {
        setUserProfile(profile);
        setProfileLoading(false);
      });
      getUserPosts(userId).then(posts => {
        setPosts(posts);
        setPostsLoading(false);
      });
    }
  }, [userId]);

  if (authLoading || profileLoading || !authUser) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <Card>
          <CardHeader className="flex flex-col items-center text-center p-6">
            <Avatar className="h-24 w-24 mb-4">
              <Skeleton className="h-24 w-24 rounded-full" />
            </Avatar>
            <Skeleton className="h-7 w-40 mb-2" />
            <Skeleton className="h-4 w-60" />
            <Skeleton className="h-4 w-48 mt-1" />
          </CardHeader>
        </Card>
        <div className="space-y-4">
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </div>
    );
  }
  
  if (!userProfile) {
    return <div className="text-center text-muted-foreground py-10">User not found.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Card>
        <CardHeader className="flex flex-col items-center text-center p-6">
          <Avatar className="h-24 w-24 mb-4">
             <AvatarImage src={`https://placehold.co/100x100.png`} alt={userProfile.name} data-ai-hint="profile avatar" />
            <AvatarFallback>{getInitials(userProfile.name)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl font-headline">{userProfile.name}</CardTitle>
          <p className="text-muted-foreground mt-2">{userProfile.bio}</p>
        </CardHeader>
      </Card>
      
      <div>
        <h2 className="text-xl font-semibold mb-4">{userProfile.name}'s Posts</h2>
        <div className="space-y-4">
        {postsLoading ? (
           <div className="space-y-4">
            <PostCardSkeleton />
            <PostCardSkeleton />
          </div>
        ) : posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="text-center text-muted-foreground py-10 bg-card rounded-lg">
            This user hasn't posted anything yet.
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
