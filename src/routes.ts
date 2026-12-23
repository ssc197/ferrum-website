// Every page of the site: its path (relative to the base), <title>, meta description, breadcrumb name and
// the pages it links to as "related". The prerender script writes one HTML file per entry.

import { DOCS } from './docs';

export type PageId =
  | 'home'
  | 'docs'
  | 'vscode'
  | 'agents'
  | 'customization'
  | 'handoff'
  | 'vault'
  | 'terminal'
  | 'agentMode'
  | 'performance'
  | 'compare'
  | 'remote'
  | 'download'
  | 'changelog'
  | 'faq'
  | 'notFound';

/** A page of the site, or a guide of the docs (`doc:<slug>`). */
export type RouteId = PageId | `doc:${string}`;

export type Route = {
  id: RouteId;
  path: string; // '' for home, 'vault/' etc.; notFound is written to 404.html
  title: string;
  description: string;
  crumb: string;
  related: RouteId[];
};

export const ROUTES: Route[] = [
  {
    id: 'docs',
    path: 'docs/',
    title: 'Docs: how to use the Ferrum editor, step by step',
    description:
      'Step-by-step guides for every feature of the Ferrum editor, in plain words: colour themes, files, git, AI agents, the Vault for API keys and more.',
    crumb: 'Docs',
    related: []
  },
  ...DOCS.map(
    (d): Route => ({ id: `doc:${d.slug}`, path: `docs/${d.slug}/`, title: d.title, description: d.description, crumb: d.name, related: [] })
  ),
  {
    id: 'home',
    path: '',
    title: 'Ferrum editor: VS Code experience in Rust, agents built in',
    description:
      'Ferrum editor is a fast, native code editor in Rust with the VS Code experience, Claude Code and Codex built in, and API keys the agent never sees.',
    crumb: 'Home',
    related: []
  },
  {
    id: 'vscode',
    path: 'vscode-in-rust/',
    title: 'The VS Code experience, rebuilt in Rust | Ferrum editor',
    description:
      'If you use VS Code, you know Ferrum: the same layout, keybindings, command palette, settings names and themes, rebuilt natively in Rust. No Electron.',
    crumb: 'VS Code experience in Rust',
    related: ['compare', 'performance', 'download']
  },
  {
    id: 'agents',
    path: 'ai-agents/',
    title: 'Claude Code and Codex built in (ACP) | Ferrum editor',
    description:
      'Ferrum runs Claude Code and Codex in a built-in chat: permission cards, review and revert per hunk, queued follow-ups, history, routines, inline chat.',
    crumb: 'AI agents',
    related: ['customization', 'handoff', 'agentMode']
  },
  {
    id: 'customization',
    path: 'agent-customization/',
    title: 'MCP servers, skills, subagents and hooks | Ferrum editor',
    description:
      'One view of the MCP servers, skills, plugins, commands, subagents and hooks that Claude Code and Codex load. Add and test servers, create skills.',
    crumb: 'Agent customization',
    related: ['agents', 'vault', 'handoff']
  },
  {
    id: 'handoff',
    path: 'handoff/',
    title: 'Handoff instead of compaction | Ferrum editor',
    description:
      'Avoid compaction and save tokens: Handoff writes short notes of the chat, lets you edit them and starts a fresh chat with the same agent or another.',
    crumb: 'Handoff',
    related: ['agents', 'customization', 'agentMode']
  },
  {
    id: 'vault',
    path: 'vault/',
    title: 'API keys AI agents never see: the Vault | Ferrum editor',
    description:
      'Ferrum’s Vault lets Claude Code or Codex call an API by a key’s name while Ferrum adds the key. Path rules, a daily budget, Windows Hello lock.',
    crumb: 'Vault',
    related: ['agents', 'customization', 'faq']
  },
  {
    id: 'terminal',
    path: 'terminal-chat/',
    title: 'Terminal in chat, beside the agents | Ferrum editor',
    description:
      'Run your own shell in Ferrum’s chat area. Each terminal chat is listed in History, and Review lists the files that changed while it ran.',
    crumb: 'Terminal in chat',
    related: ['agents', 'agentMode', 'remote']
  },
  {
    id: 'agentMode',
    path: 'agent-mode/',
    title: 'Agent Mode: a chat-first window | Ferrum editor',
    description:
      'Agent Mode turns the window into a chat with file-change cards, no editor services running. Ctrl+Alt+E switches to the full editor and back.',
    crumb: 'Agent Mode',
    related: ['agents', 'handoff', 'performance']
  },
  {
    id: 'performance',
    path: 'performance/',
    title: 'A fast, lightweight code editor, measured | Ferrum editor',
    description:
      'Ferrum’s first frame is on screen in 21 to 26 ms at about 40 MB; an idle window uses no CPU and no GPU is needed. How it was measured.',
    crumb: 'Performance',
    related: ['compare', 'vscode', 'download']
  },
  {
    id: 'compare',
    path: 'compare/',
    title: 'Ferrum editor vs VS Code and Zed: measured speed and memory',
    description:
      'Ferrum, Zed and VS Code measured on Windows 11: 97 ms to a window and 79 MB for Ferrum, against 422 ms and 1,393 MB for VS Code. Method included.',
    crumb: 'Compared with VS Code and Zed',
    related: ['performance', 'vscode', 'vault']
  },
  {
    id: 'remote',
    path: 'remote-wsl/',
    title: 'A WSL-first editor, with SSH and containers | Ferrum editor',
    description:
      'Ferrum runs on Windows while a small server in your WSL distribution does the file, git and terminal work. Also SSH hosts and containers.',
    crumb: 'Remote and WSL',
    related: ['performance', 'download', 'terminal']
  },
  {
    id: 'download',
    path: 'download/',
    title: 'Download the Ferrum editor for Windows, macOS and Linux',
    description:
      'Download Ferrum 0.1.4: MSI or zip for Windows, DMG or zip for macOS on Apple silicon, .deb or tar.gz for Linux. Checksums and first-start notes.',
    crumb: 'Download',
    related: ['changelog', 'faq', 'performance']
  },
  {
    id: 'changelog',
    path: 'changelog/',
    title: 'Changelog: what is new in each release of the Ferrum editor',
    description:
      'What changed in each Ferrum release: language servers installed on request, Vault path rules, the daily budget per key, Windows Hello unlock.',
    crumb: 'Changelog',
    related: ['download', 'vault', 'faq']
  },
  {
    id: 'faq',
    path: 'faq/',
    title: 'Ferrum editor FAQ: VS Code fork? Extensions? GPU? API keys?',
    description:
      'Is Ferrum a VS Code fork? Does it run extensions or need a GPU? How does an agent use an API key without seeing it? Answers to common questions.',
    crumb: 'FAQ',
    related: ['vscode', 'handoff', 'vault']
  },
  {
    id: 'notFound',
    path: '404.html',
    title: 'Page not found | Ferrum editor',
    description: 'This page does not exist. Ferrum is an agent-first code editor written in Rust.',
    crumb: 'Not found',
    related: ['vscode', 'agents', 'download']
  }
];

export const byId = (id: RouteId): Route => ROUTES.find(r => r.id === id)!;

export const BASE: string = import.meta.env.BASE_URL;

/** The site-relative URL of a page, with the base path. */
export const href = (id: RouteId): string => BASE + byId(id).path;
