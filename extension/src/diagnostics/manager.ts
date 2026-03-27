import * as vscode from 'vscode';
import { ReviewIssue } from 'shared';

export class DiagnosticsManager {
  private collection: vscode.DiagnosticCollection;

  constructor(name: string) {
    this.collection = vscode.languages.createDiagnosticCollection(name);
  }

  public updateDiagnostics(document: vscode.TextDocument, issues: ReviewIssue[]) {
    const diagnostics: vscode.Diagnostic[] = issues.map(issue => {
      const line = issue.line > 0 ? issue.line - 1 : 0;
      const range = new vscode.Range(line, 0, line, Number.MAX_VALUE);
      const severity = issue.severity === 'error'
        ? vscode.DiagnosticSeverity.Error
        : issue.severity === 'warning'
          ? vscode.DiagnosticSeverity.Warning
          : vscode.DiagnosticSeverity.Information;

      return new vscode.Diagnostic(range, issue.message, severity);
    });

    this.collection.set(document.uri, diagnostics);
  }

  public clear() {
    this.collection.clear();
  }
}
