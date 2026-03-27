export interface ReviewRequest {
  code: string;
  language?: string;
}

export interface ReviewIssue {
  line: number;
  message: string;
  severity: "error" | "warning" | "info";
}

export interface ReviewResponse {
  issues: ReviewIssue[];
}

export interface FixRequest {
  code: string;
  issueMessage: string;
  line?: number;
}

export interface FixResponse {
  fixedCode: string;
  explanation: string;
}
