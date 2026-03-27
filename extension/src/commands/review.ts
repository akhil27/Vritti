import * as vscode from 'vscode';
import { apiClient } from '../api/client';

export function registerReviewCommand() {
  return vscode.commands.registerCommand('ai-code-review.review', async () => {
    vscode.window.showInformationMessage('AI Code Review: Analyzing code...');

    // Stub review logic
    const editor = vscode.window.activeTextEditor;
    if (editor) {
      const code = editor.document.getText();
      try {
        const response = await apiClient.reviewCode(code);
        vscode.window.showInformationMessage(`AI Code Review: Found ${response.issues.length} issues.`);
      } catch (e) {
        vscode.window.showErrorMessage('AI Code Review: Analysis failed.');
      }
    }
  });
}
