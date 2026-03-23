import React, { useState } from 'react';

const ReplyButton = ({ showReplies, onClick }) => {
  return <span className="pl-6 text-sm text-gray-500 cursor-pointer" onClick={onClick}>{showReplies ? 'Hide Replies' : 'Show Replies'}</span>
}

const CommentContent = ({ comment }) => (
  <div>
    <div className="flex items-center gap-2"> 
      <img src="https://styles.redditmedia.com/t5_2qp7h/styles/communityIcon_raj7xefnp7af1.PNG?width=128&frame=1&auto=webp&s=7b3aa76f7bd149d91c6c7c67c8c2905475a73855" alt={comment.name} className="w-10 h-10 rounded-full" />
      <h2 className="text-lg font-bold">{comment.name}</h2>
    </div>
    <p className="text-sm text-gray-500 my-2">{comment.comment}</p>
  </div>
)

const CommentItem = ({ comment }) => {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className="p-6">
      <CommentContent comment={comment} />
      {!!comment.replies?.length && (
        <div className="border-l-2 border-slate-500 mt-2">
          <ReplyButton showReplies={showReplies} onClick={() => setShowReplies(oldShowReplies => !oldShowReplies)} />
          {showReplies && <NestedCommentsList comments={comment.replies} />}
        </div>
      )}
    </div>
  );
}

export default function NestedCommentsList({ comments }) {
  if (!comments?.length) return null;

  return (
    <div className="flex flex-col gap-2">
      {comments.map(comment => <CommentItem key={comment.id} comment={comment} />)}
    </div>
  );
}
