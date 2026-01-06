import { Link } from 'react-router-dom';

const BlogPost = ({ post }) => {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const truncateContent = (content, maxLength = 150) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    return (
        <div className="card p-6 hover:scale-105 transition-all duration-300 group">
            {post.coverImage && (
                <div className="mb-4 rounded-lg overflow-hidden">
                    <img
                        src={`http://localhost:5000${post.coverImage}`}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
            )}

            <h3 className="text-2xl font-bold mb-2 gradient-text">
                {post.title}
            </h3>

            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                <span>By {post.author?.username || 'Unknown'}</span>
                <span>•</span>
                <span>{formatDate(post.createdAt)}</span>
            </div>

            <p className="text-gray-300 mb-4">
                {truncateContent(post.content)}
            </p>

            <Link
                to={`/post/${post.id}`}
                className="inline-block btn-primary text-sm"
            >
                Read More →
            </Link>
        </div>
    );
};

export default BlogPost;
