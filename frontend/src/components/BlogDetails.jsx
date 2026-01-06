import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import Skeleton from './Skeleton';

const BlogDetails = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [comment, setComment] = useState('');

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await api.get(`/posts/${id}`);
                setPost(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch post details');
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post(`/posts/${id}/comments`, { content: comment });
            setPost({
                ...post,
                comments: [...(post.comments || []), response.data]
            });
            setComment('');
        } catch (err) {
            alert('Failed to add comment');
        }
    };

    if (loading) return <Skeleton variant="details" />;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
    if (!post) return <div className="text-center py-20">Post not found</div>;

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <Link to="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
                ← Back to Feed
            </Link>

            <h1 className="text-5xl font-bold gradient-text mb-6">{post.title}</h1>

            <div className="flex items-center gap-4 text-gray-400 mb-8">
                <span>By {post.author?.username}</span>
                <span>•</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>

            {post.coverImage && (
                <img
                    src={`http://localhost:5000${post.coverImage}`}
                    alt={post.title}
                    className="w-full h-96 object-cover rounded-2xl mb-12 shadow-2xl"
                />
            )}

            <div className="prose prose-invert prose-purple max-w-none text-gray-200 text-lg leading-relaxed mb-16">
                {post.content}
            </div>

            <section className="border-t border-white/10 pt-12">
                <h2 className="text-3xl font-bold mb-8">Comments ({post.comments?.length || 0})</h2>

                <form onSubmit={handleCommentSubmit} className="mb-12">
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your thoughts..."
                        className="input-field mb-4 h-32 resize-none"
                        required
                    />
                    <button type="submit" className="btn-primary">Post Comment</button>
                </form>

                <div className="space-y-6">
                    {post.comments?.map((c) => (
                        <div key={c.id} className="card p-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-purple-400">{c.author?.username}</span>
                                <span className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-gray-300">{c.content}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default BlogDetails;
