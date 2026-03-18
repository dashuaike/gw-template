import { useBlogStore } from '../store/useBlogStore'

export default function LikeButton({ slug }) {
  const liked = useBlogStore((s) => s.likedPosts.includes(slug))
  const toggleLike = useBlogStore((s) => s.toggleLike)

  return (
    <button
      className={`like-btn ${liked ? 'liked' : ''}`}
      onClick={() => toggleLike(slug)}
      aria-label={liked ? '取消点赞' : '点赞'}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      <span>{liked ? '已赞' : '点赞'}</span>
    </button>
  )
}
