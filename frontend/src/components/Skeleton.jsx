const Skeleton = ({ variant }) => {
    if (variant === 'card') {
        return (
            <div className="card p-6 animate-pulse">
                <div className="w-full h-48 bg-white/5 rounded-lg mb-4" />
                <div className="h-8 bg-white/5 rounded mb-2 w-3/4" />
                <div className="flex gap-2 mb-3">
                    <div className="h-4 bg-white/5 rounded w-1/4" />
                    <div className="h-4 bg-white/5 rounded w-1/4" />
                </div>
                <div className="space-y-2 mb-4">
                    <div className="h-4 bg-white/5 rounded w-full" />
                    <div className="h-4 bg-white/5 rounded w-5/6" />
                </div>
                <div className="h-10 bg-white/5 rounded w-1/3" />
            </div>
        );
    }

    if (variant === 'details') {
        return (
            <div className="max-w-4xl mx-auto py-12 px-4 animate-pulse">
                <div className="h-6 bg-white/5 rounded w-24 mb-8" />
                <div className="h-12 bg-white/5 rounded w-3/4 mb-6" />
                <div className="flex gap-4 mb-8">
                    <div className="h-4 bg-white/5 rounded w-32" />
                    <div className="h-4 bg-white/5 rounded w-24" />
                </div>
                <div className="w-full h-96 bg-white/5 rounded-2xl mb-12" />
                <div className="space-y-4">
                    <div className="h-4 bg-white/5 rounded w-full" />
                    <div className="h-4 bg-white/5 rounded w-full" />
                    <div className="h-4 bg-white/5 rounded w-5/6" />
                    <div className="h-4 bg-white/5 rounded w-4/5" />
                </div>
            </div>
        );
    }

    return <div className="animate-pulse bg-white/5 rounded" />;
};

export default Skeleton;
