import React from 'react';
import { NESTED_COMMENTS } from '../utils/constants';
import NestedCommentsList from './NestedCommentsList';

export default function NestedComments() {
  return (
    <div className="mx-4">
      <NestedCommentsList comments={NESTED_COMMENTS} />
    </div>
  )
}
