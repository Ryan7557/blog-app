import { useState, useEffect } from 'react';
import api from '../utils/api';
import BlogPost from './BlogPost';
import Skeleton from './Skeleton';

const BlogList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await api.get('/posts');
            setPosts(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch posts');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-5xl font-bold gradient-text mb-12 text-center">
                    Latest Nicheblogs
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Skeleton key={i} variant="card" />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-5xl font-bold gradient-text mb-12 text-center">
                Latest Nicheblogs
            </h1>

            {posts.length === 0 ? (
                <div className="text-center text-gray-400 py-16">
                    <p className="text-xl">No posts yet. Be the first to create one!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <BlogPost key={post.id} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default BlogList;
