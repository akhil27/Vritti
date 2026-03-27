import * as http from 'http';
import { ReviewRequest, ReviewResponse, FixRequest, FixResponse } from 'shared';

class ApiClient {
  private baseUrl = 'http://localhost:3000/api';

  public async reviewCode(code: string): Promise<ReviewResponse> {
    const data: ReviewRequest = { code };
    return this.post<ReviewResponse>('/review', data);
  }

  public async fixCode(code: string, issueMessage: string): Promise<FixResponse> {
    const data: FixRequest = { code, issueMessage };
    return this.post<FixResponse>('/fix', data);
  }

  private post<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => {
      const data = JSON.stringify(body);
      const req = http.request(
        `${this.baseUrl}${path}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(data),
          },
        },
        (res) => {
          let responseBody = '';
          res.on('data', (chunk) => {
            responseBody += chunk;
          });
          res.on('end', () => {
            if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
              resolve(JSON.parse(responseBody));
            } else {
              reject(new Error(`Request failed with status ${res.statusCode}: ${responseBody}`));
            }
          });
        }
      );

      req.on('error', (e) => {
        reject(e);
      });

      req.write(data);
      req.end();
    });
  }
}

export const apiClient = new ApiClient();
