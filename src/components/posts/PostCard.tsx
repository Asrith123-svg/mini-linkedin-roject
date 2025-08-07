'use client';

import Link from 'next/link';
import type { Post } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  const formattedTimestamp = post.createdAt
    ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true })
    : 'Just now';

  return (
    <Card>
      <CardHeader className="p-4">
        <div className="flex items-center space-x-3">
           <Avatar>
             <AvatarImage src={`https://placehold.co/100x100.png`} alt={post.authorName} data-ai-hint="profile avatar" />
            <AvatarFallback>{getInitials(post.authorName)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <Link href={`/profile/${post.authorId}`} className="font-semibold hover:underline">
              {post.authorName}
            </Link>
            <span className="text-xs text-muted-foreground">{formattedTimestamp}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <p className="whitespace-pre-wrap">{post.content}</p>
      </CardContent>
    </Card>
  );
}
