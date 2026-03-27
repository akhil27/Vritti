# AI Code Review Architecture

This project is structured as a monorepo consisting of three main packages:

## Packages

### `extension`
The VS Code extension (Frontend). It provides the user interface directly inside the VS Code editor.
Features include:
- A webview sidebar for interacting with the AI.
- Commands to trigger code reviews and automatic fixes.
- Diagnostics generation for inline issue highlights.

### `backend`
The AI Engine API (Backend). It is a Node.js/Express server that acts as a middleware between the extension and AI models (like Anthropic's Claude).
Features include:
- `POST /api/review`: Receives code, sends it to the AI for analysis, and returns bugs/vulnerabilities.
- `POST /api/fix`: Receives issue context and code, asks the AI for a fix, and returns patched code.
- `GET /health`: Health check endpoint.

### `shared`
Shared TypeScript types between the extension and backend. This ensures the API contract is strictly followed on both ends.

## Communication & API Contracts

The VS Code extension communicates with the backend via HTTP REST endpoints.

### 1. Code Review
**Endpoint:** `POST /api/review`

**Request:**
```typescript
{
  fileUri: string;
  code: string;
  language: string;
}
```

**Response:**
```typescript
{
  issues: Array<{
    line: number;
    message: string;
    severity: "error" | "warning" | "info";
  }>;
}
```

### 2. Code Fix
**Endpoint:** `POST /api/fix`

**Request:**
```typescript
{
  code: string;
  issueMessage: string;
  line: number;
}
```

**Response:**
```typescript
{
  fixedCode: string;
  explanation: string;
}
```
