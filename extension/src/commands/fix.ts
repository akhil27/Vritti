import * as vscode from 'vscode';
import { apiClient } from '../api/client';

export function registerFixCommand() {
  return vscode.commands.registerCommand('ai-code-review.fix', async () => {
    vscode.window.showInformationMessage('AI Code Review: Auto-fixing issue...');

    // Stub fix logic
    const editor = vscode.window.activeTextEditor;
    if (editor) {
      const code = editor.document.getText();
      try {
        const response = await apiClient.fixCode(code, "Mock issue to fix");
        vscode.window.showInformationMessage('AI Code Review: Fix applied (mock).');
      } catch (e) {
        vscode.window.showErrorMessage('AI Code Review: Fix failed.');
      }
    }
  });
}
