import * as vscode from 'vscode';
import { registerReviewCommand } from './commands/review';
import { registerFixCommand } from './commands/fix';
import { SidebarProvider } from './webview/sidebar';

export function activate(context: vscode.ExtensionContext) {
  console.log('AI Code Review extension is now active!');

  const sidebarProvider = new SidebarProvider(context.extensionUri);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('aiCodeReviewSidebar', sidebarProvider)
  );

  context.subscriptions.push(registerReviewCommand());
  context.subscriptions.push(registerFixCommand());
}

export function deactivate() {}
