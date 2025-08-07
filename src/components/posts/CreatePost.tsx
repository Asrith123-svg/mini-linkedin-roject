'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Sparkles, Loader2 } from 'lucide-react';

import { db } from '@/lib/firebase';
import { suggestHashtags } from '@/ai/flows/suggest-hashtags';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  content: z.string().min(1, 'Post cannot be empty.').max(500, 'Post cannot exceed 500 characters.'),
});
import { createPost } from '@/lib/api';

export function CreatePost() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
    },
  });

  const postContent = form.watch('content');

  const handleSuggestHashtags = async () => {
    if (!postContent) {
      toast({
        title: 'Content is empty',
        description: 'Please write something before suggesting hashtags.',
        variant: 'destructive',
      });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestHashtags({ postText: postContent });
      setHashtags(result.hashtags);
    } catch (error) {
      toast({
        title: 'Failed to suggest hashtags',
        description: 'An error occurred while communicating with the AI.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const appendHashtag = (tag: string) => {
    form.setValue('content', `${postContent} ${tag}`);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({ title: 'Not authenticated', description: 'Please log in to post.', variant: 'destructive' });
      return;
    }
    try {
      await addDoc(collection(db, 'posts'), {
        authorId: user.uid,
        authorName: user.name,
        content: values.content,
      const result = await createPost({
        authorId: user.id,
        content: values.content,
      });
      if (result._id) {
        form.reset();
        setHashtags([]);
        toast({ title: 'Success!', description: 'Your post has been published.' });
      } else {
        toast({ title: 'Error', description: 'Failed to publish post.', variant: 'destructive' });
      }
      toast({ title: 'Error', description: 'Failed to publish post.', variant: 'destructive' });
    }
  }

  return (
    <Card>
      <CardContent className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <Textarea
                    placeholder={`What's on your mind, ${user?.name}?`}
                    className="resize-none border-0 focus-visible:ring-0 shadow-none p-0"
                    rows={4}
                    {...field}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {hashtags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-accent" onClick={() => appendHashtag(tag)}>
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSuggestHashtags}
                disabled={isSuggesting || !postContent}
              >
                {isSuggesting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4 text-accent" />
                )}
                Suggest Hashtags
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting || !postContent}>
                {form.formState.isSubmitting ? 'Posting...' : 'Post'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
