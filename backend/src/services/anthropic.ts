import { ReviewRequest, ReviewResponse, FixRequest, FixResponse } from 'shared';

export const mockReview = async (request: ReviewRequest): Promise<ReviewResponse> => {
  return {
    issues: [
      {
        line: 1,
        message: 'Mock issue 1 detected in code',
        severity: 'warning'
      }
    ]
  };
};

export const mockFix = async (request: FixRequest): Promise<FixResponse> => {
  return {
    fixedCode: '// fixed code here\n' + request.code,
    explanation: 'Applied mock fix for: ' + request.issueMessage
  };
};
