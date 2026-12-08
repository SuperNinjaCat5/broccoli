// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { execFile } from 'child_process';

let interval: NodeJS.Timeout;

var is_scaring: boolean = true;

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, broccoli shii is now active!');

	let interuptPerMin = 10;

	function playSound(file: string) {
		if (process.platform === 'win32') {
			const p = file.replace(/'/g, "''");
			const cmd = `Add-Type -AssemblyName presentationCore; $m = New-Object System.Windows.Media.MediaPlayer; $m.Open([uri]'${p}'); $m.Volume = 1; $m.Play(); Start-Sleep -Seconds 6`;
			execFile('powershell', ['-NoProfile', '-Command', cmd], { windowsHide: true }, (err) => {
				if (err) { console.log('broccoli audio error', err); }
			});
		}
		else if (process.platform === 'darwin') {
			execFile('afplay', [file], (err) => {
				if (err) { console.log('broccoli audio error', err); }
			});
		}
		else {
			execFile('ffplay', ['-nodisp', '-autoexit', file], (err) => {
				if (err) { console.log('broccoli audio error', err); }
			});
		}
	}

	function FAHH() {
		if (!is_scaring) {
			return;
		}

		const mediaRoot = vscode.Uri.joinPath(context.extensionUri, 'src', 'media');
		const panel = vscode.window.createWebviewPanel(
			'broccoli',
			'👁',
			vscode.ViewColumn.Active,
			{ localResourceRoots: [mediaRoot] }
		);

		const img = panel.webview.asWebviewUri(vscode.Uri.joinPath(mediaRoot, 'broccoli.png'));
		const csp = panel.webview.cspSource;

		panel.webview.html = `<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${csp}; style-src 'unsafe-inline';">
	<style>
		html, body { margin: 0; height: 100%; background: #000; overflow: hidden; }
		img { width: 100%; height: 100%; object-fit: contain; }
	</style>
</head>
<body>
	<img src="${img}">
</body>
</html>`;

		playSound(vscode.Uri.joinPath(mediaRoot, 'broccoli.mp3').fsPath);

		setTimeout(() => panel.dispose(), 4000);
	}


	interval = setInterval(FAHH, 1000 * 60 * interuptPerMin);

	context.subscriptions.push({ dispose: () => clearInterval(interval) });

	const toggle = vscode.commands.registerCommand('broccoli.toggle', () => {
		is_scaring = !is_scaring;
		if (is_scaring) {
			vscode.window.showInformationMessage('broccoli: enabled!!!!');
		}
		else {
			vscode.window.showInformationMessage('broccoli: wtf no disable you chud max supreme');
		}
	});

	context.subscriptions.push(toggle);

}

// This method is called when your extension is deactivated
export function deactivate() {
	if (interval) {
		clearInterval(interval);
	}
}