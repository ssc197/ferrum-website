// The documentation: every page is plain data, drawn by pages/Docs.tsx.
// In the texts: `code`, **bold** and [label](page), where page is a doc's slug or a route id.

// A close-up of one part of the app, from public/img/docs. w and h are its size on the page
// (the file has twice the pixels); with `step` it sits under that step, counted from 1.
export type DocPic = { file: string; w: number; h: number; alt: string; step?: number };

export type DocSection = {
  h: string;
  text?: string[];
  steps?: string[];
  list?: string[];
  table?: { head: [string, string]; rows: [string, string][] };
  code?: string;
  shot?: string;
  pics?: DocPic[];
  after?: string[];
  note?: string;
  next?: boolean; // only in the unreleased build (VITE_DOCS_NEXT=1)
  was?: boolean; // only in the released build: a `next` section replaces it
};

export type Doc = {
  slug: string;
  group: string;
  name: string; // in the menu
  title: string; // <title>
  h1: string;
  description: string;
  lead: string;
  sections: DocSection[];
  next?: boolean; // describes a feature that is not in a release yet: built only with VITE_DOCS_NEXT=1
};

export const DOC_GROUPS: { name: string; about: string }[] = [
  { name: 'Start here', about: 'Install Ferrum, find your way around and make it look the way you like.' },
  { name: 'Everyday work', about: 'Files, editing, search, the terminal and saving versions with git.' },
  { name: 'Working with AI', about: 'Chat with Claude Code or Codex, check what it changed and undo what you do not want.' },
  { name: 'API keys', about: 'Let an agent use a service for you without ever seeing your key.' },
  { name: 'Going further', about: 'Linux folders, other computers, working together and optional parts.' },
  { name: 'Help', about: 'Shortcuts, words explained and what to do when something does not work.' }
];

const ALL: Doc[] = [
  // ------------------------------------------------------------------ Start here
  {
    slug: 'install',
    group: 'Start here',
    name: 'Install and first start',
    title: 'Install Ferrum and open your first folder | Ferrum docs',
    h1: 'Install Ferrum and open your first folder',
    description: 'Install the Ferrum editor on Windows, macOS or Linux, answer the first questions and open a folder. Step by step, no experience needed.',
    lead: 'It takes a few minutes. You need no account, and Ferrum itself is free.',
    sections: [
      {
        h: 'Install on Windows',
        steps: [
          'Open the [Download](download) page and click the **.msi** file for Windows.',
          'Open the file when it has downloaded.',
          'If Windows says “Windows protected your PC”, click **More info**, then **Run anyway**. It says this because the file is not signed yet.',
          'Open the Start menu and click **Ferrum**.'
        ]
      },
      {
        h: 'Install on a Mac',
        steps: [
          'You need a Mac with an Apple chip (M1 or newer).',
          'On the [Download](download) page, click the **.dmg** file and open it.',
          'Drag Ferrum to **Applications**.',
          'The first time only: right-click Ferrum in Applications and choose **Open**.'
        ]
      },
      { h: 'Install on Linux', text: ['The [Download](download) page has the commands for Ubuntu and Debian, and for other distributions.'] },
      {
        h: 'The first start',
        pics: [
          { file: 'first-start', w: 452, h: 565, alt: 'The first question, How do you want to use Ferrum, with two choices: IDE and Agent mode.' }
        ],
        text: ['Ferrum asks how you want to use it. You can change both answers later.'],
        list: [
          '**IDE**: the editor, with files, search and a terminal, with the AI chat at the side. Choose this if you are not sure.',
          '**Agent mode**: a window with only the chat. See [Agent Mode](agent-mode).',
          '**Choose features**: which parts are switched on. The suggested choices are fine.'
        ]
      },
      {
        h: 'Open a folder',
        pics: [
          { file: 'file-open-folder', w: 448, h: 200, step: 1, alt: 'The File menu, open, with Open Folder marked.' },
          { file: 'trust-folder', w: 456, h: 228, step: 3, alt: 'The question about trusting the folder, with the Trust Folder button marked.' }
        ],
        text: ['Ferrum works with one folder at a time, usually one project.'],
        steps: [
          'Click **File**, then **Open Folder...**.',
          'Choose the folder and confirm.',
          'Ferrum asks “Do you trust the authors of the files in this folder?”. Choose **Trust Folder** for your own work.',
          'Your files appear in the Explorer at the left. Click one to open it.'
        ],
        note: 'Choose **Don’t Trust** for a folder from someone you do not know. You can still read and edit the files, but Ferrum starts no AI agent and no language server there. To change your answer, click **Restricted Mode** at the bottom of the window.'
      }
    ]
  },
  {
    slug: 'window',
    group: 'Start here',
    name: 'Find your way around',
    title: 'Find your way around the Ferrum window | Ferrum docs',
    h1: 'Find your way around the window',
    description: 'What each part of the Ferrum window does: the icons at the left, tabs, the chat, the bottom panel and the command palette that finds everything.',
    lead: 'If you have used VS Code, you already know this window. If not, this page is all you need.',
    sections: [
      {
        h: 'The parts of the window',
        shot: 'chat',
        table: {
          head: ['Where', 'What it is'],
          rows: [
            ['Top', 'The menus, a search box, and buttons for **Agent mode**, **Share** and **Chat**. **Share** shows only when Collaboration is on.'],
            ['Icons at the left', 'From the top: files, Agent Customizations (the star), search, Source Control, extensions and the Vault. The gear at the bottom opens settings.'],
            ['Middle', 'Your open files, one tab each.'],
            ['Right', 'The chat with an AI agent.'],
            ['Bottom panel', 'The terminal. Press **Ctrl+J** to show or hide it.'],
            ['Bottom line', 'The status bar: the git branch, the line you are on, the Vault.']
          ]
        }
      },
      {
        h: 'Find any command',
        pics: [
          { file: 'command-palette', w: 496, h: 187, step: 2, alt: 'The command palette after typing theme. Color Theme is the first line.' }
        ],
        text: ['You never have to remember where something is.'],
        steps: [
          'Press **Ctrl+Shift+P**. A box called the command palette opens.',
          'Type a word for what you want, for example `theme` or `terminal`.',
          'Press the arrow keys to choose a line, then **Enter**.'
        ],
        after: ['When these docs say “run **New Terminal**”, this is how.']
      },
      {
        h: 'Make room',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+B', 'show or hide the files at the left'],
            ['Ctrl+J', 'show or hide the bottom panel'],
            ['Ctrl+Alt+B', 'show or hide the chat at the right'],
            ['Ctrl+\\', 'see two files side by side']
          ]
        }
      }
    ]
  },
  {
    slug: 'look',
    group: 'Start here',
    name: 'Theme and text size',
    title: 'Change the colour theme and text size | Ferrum docs',
    h1: 'Change the colours and the text size',
    description: 'Switch the Ferrum editor to a light or dark theme, use a VS Code theme, make text larger and choose how roomy the window is.',
    lead: 'Pick a light or dark look, and make the text comfortable to read.',
    sections: [
      {
        h: 'Change the colour theme',
        pics: [
          { file: 'theme-list', w: 497, h: 177, step: 2, alt: 'The list of themes: Ferrum Light, Ferrum Forge, Ferrum Oxide and Ferrum Dark.' }
        ],
        steps: [
          'Click **File**, then **Preferences: Color Theme**. Or press **Ctrl+K**, then **Ctrl+T**.',
          'Press the up and down keys. The window changes as you move, so you can compare.',
          'Press **Enter** to keep the one you like, or **Esc** to go back.'
        ],
        list: [
          '**Ferrum Forge**: warm and dark. This is the one you start with.',
          '**Ferrum Light**: light.',
          '**Ferrum Oxide** and **Ferrum Dark**: two more dark themes.'
        ]
      },
      {
        h: 'Use a VS Code theme',
        steps: [
          'Get the theme’s `.json` file.',
          'Put it in Ferrum’s themes folder. On Windows, paste `%APPDATA%\\ferrum\\themes` into File Explorer; on Linux it is `~/.config/ferrum/themes`. Make the folder if it is not there.',
          'Open the theme list again. Your theme is at the end.'
        ]
      },
      {
        h: 'Make everything larger or smaller',
        steps: ['Press **Ctrl+=** to make the whole window larger.', 'Press **Ctrl+-** to make it smaller.', 'Click **View**, then **Reset Zoom**, to go back to normal.']
      },
      {
        h: 'Change only the text of your files',
        pics: [
          { file: 'settings-text-size', w: 500, h: 351, step: 2, alt: 'Settings, showing the colour themes, Editor font size and Density.' }
        ],
        steps: ['Press **Ctrl+,** to open Settings.', 'Find **Editor font size** and type a number, for example 16.', 'The change applies at once.']
      },
      {
        h: 'Other things you can change in Settings',
        list: [
          '**Density**: how much space there is between rows.',
          '**Minimap**: the small picture of your file at the right edge.',
          '**Word wrap**: long lines continue on the next row. **Alt+Z** turns it on and off.'
        ]
      }
    ]
  },
  // ------------------------------------------------------------------ Everyday work
  {
    slug: 'files',
    group: 'Everyday work',
    name: 'Files and saving',
    title: 'Create, open, save and recover files | Ferrum docs',
    h1: 'Create, open, save and recover files',
    description: 'Make new files and folders in the Ferrum editor, open them quickly, save automatically and get unsaved work back after a crash.',
    lead: 'Everything you do with files, from making one to getting unsaved work back.',
    sections: [
      {
        h: 'Create, rename and delete',
        pics: [
          { file: 'files-right-click', w: 314, h: 268, step: 2, alt: 'The menu that opens when you right-click a folder: New File, New Folder, Rename, Delete and more.' }
        ],
        steps: [
          'Click the files icon at the top left, or press **Ctrl+Shift+E**.',
          'Right-click a folder and choose **New File...** or **New Folder...**.',
          'Type a name and press **Enter**.',
          'To rename or delete, right-click the file and choose **Rename...** or **Delete**. Deleted files go to the trash.'
        ]
      },
      {
        h: 'Open a file quickly',
        steps: ['Press **Ctrl+P**.', 'Type a part of the file’s name.', 'Press **Enter** to open it.']
      },
      {
        h: 'Save',
        list: [
          'Press **Ctrl+S** to save the file you are in.',
          'Click **File**, then **Auto Save**, and Ferrum saves for you.',
          'Closed a tab by mistake? Press **Ctrl+Shift+T** to open it again.'
        ]
      },
      {
        h: 'Get unsaved work back after a crash',
        text: ['Ferrum keeps a record of unsaved changes. After a crash or a power cut, open the same folder again: Ferrum restores them and tells you.'],
        list: [
          'Read the restored text. If it is right, save the file.',
          'Choose **Discard** if you do not want it.',
          'Run **Review Recoverable Files** to see everything that can still be restored.'
        ]
      }
    ]
  },
  {
    slug: 'editing',
    group: 'Everyday work',
    name: 'Edit, find and replace',
    title: 'Edit text, find and replace across files | Ferrum docs',
    h1: 'Edit text, find and replace',
    description: 'Undo, move lines, edit several places at once, and find or replace text in one file or a whole folder with the Ferrum editor.',
    lead: 'The few actions you will use every day, and some that save a lot of time.',
    sections: [
      {
        h: 'The basics',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+Z', 'undo'],
            ['Ctrl+Y', 'redo'],
            ['Alt+Up or Alt+Down', 'move a line'],
            ['Shift+Alt+Down', 'copy a line'],
            ['Ctrl+/', 'turn a line into a comment, or back']
          ]
        }
      },
      {
        h: 'Find and replace in one file',
        pics: [
          { file: 'find-replace', w: 510, h: 102, step: 3, alt: 'The find box with a word typed in it and a second box for what it should become.' }
        ],
        steps: ['Press **Ctrl+F** and type what you are looking for.', 'Press **Enter** to go to the next match.', 'Press **Ctrl+H** to also type what it should become.']
      },
      {
        h: 'Find and replace in the whole folder',
        steps: [
          'Press **Ctrl+Shift+F** and type the text.',
          'Click a result to open that place.',
          'To replace, press **Ctrl+Shift+H**, type the new text and choose **Replace All**. Ferrum tells you how many places will change and asks first.'
        ]
      },
      {
        h: 'Change several places at once',
        steps: ['Double-click a word to select it.', 'Press **Ctrl+D** to also select the next place it appears. Press it again for more.', 'Type. All of them change together.', 'Press **Esc** when you are done.']
      },
      { h: 'Hide parts of a long file', text: ['Click the small arrow beside a line number to fold that part away. Click it again to bring it back.'] }
    ]
  },
  {
    slug: 'terminal',
    group: 'Everyday work',
    name: 'The terminal',
    title: 'Use the built-in terminal and choose a shell | Ferrum docs',
    h1: 'Use the terminal',
    description: 'Open a terminal inside the Ferrum editor, run commands in your project folder and choose PowerShell, Git Bash, WSL or another shell.',
    lead: 'A terminal is a place where you type commands. Many projects are started this way, for example with npm run dev.',
    sections: [
      {
        h: 'Open a terminal',
        pics: [
          { file: 'terminal-menu', w: 266, h: 102, step: 1, alt: 'The Terminal menu, open, with New Terminal marked.' }
        ],
        steps: ['Click **Terminal**, then **New Terminal**.', 'It opens at the bottom, already in your project’s folder.', 'Type a command and press **Enter**.'],
        after: ['Press **Ctrl+`** (the key above Tab on many keyboards) to show or hide it.']
      },
      { h: 'Stop something that is running', text: ['Click in the terminal and press **Ctrl+C**. Closing the terminal also ends what it started.'] },
      {
        h: 'Choose which shell opens on Windows',
        text: [
          'Ferrum uses PowerShell unless you choose another one. Click **File**, then **Preferences: Settings (JSON)**, and add these lines inside the outer braces. This example uses Git Bash; `Command Prompt` and `PowerShell` work the same way.'
        ],
        code: '"terminal.integrated.profiles.windows": {\n  "My shell": { "source": "Git Bash" }\n},\n"terminal.integrated.defaultProfile.windows": "My shell"'
      },
      { h: 'A terminal beside your AI chats', text: ['You can also run a terminal in the chat area. See [Terminal in chat](terminal-in-chat).'] }
    ]
  },
  {
    slug: 'git',
    group: 'Everyday work',
    name: 'Save versions with git',
    title: 'Save versions of your work with git | Ferrum docs',
    h1: 'Save versions of your work with git',
    description: 'See what changed, save a version (commit), switch branches and clean up old worktrees in the Ferrum editor’s Source Control view.',
    lead: 'Git keeps versions of your project, so you can see what changed and go back. A saved version is called a commit.',
    sections: [
      {
        h: 'Before you start',
        text: ['Git is a separate program. If Ferrum says “Git was not found”, install it from git-scm.com and choose **Retry**. If your folder has no versions yet, run **Initialize Repository**.']
      },
      {
        h: 'Save a version',
        pics: [
          { file: 'git-save-version', w: 248, h: 186, step: 3, alt: 'Source Control: the message box, the Commit button, and a changed file with its + marked.' }
        ],
        steps: [
          'Press **Ctrl+Shift+G** to open Source Control. It lists every file you changed.',
          'Click a file to see the old and the new text together.',
          'Point at each file you want in this version and click its **+**.',
          'Type a short message that says what you changed.',
          'Click **Commit**.'
        ]
      },
      {
        h: 'Undo a change you have not saved as a version',
        pics: [
          { file: 'git-discard', w: 248, h: 76, alt: 'A changed file in Source Control with the curved Discard Changes arrow marked.' }
        ],
        text: ['Point at the file and click the curved arrow, **Discard Changes**. Ferrum asks before it does it.'],
        note: 'This puts the file back to the last version. The changes you discard are lost.'
      },
      {
        h: 'Work on a branch',
        text: ['A branch is a separate line of work, so you can try something without touching the main version.'],
        steps: ['Open the command palette with **Ctrl+Shift+P**.', 'Run **Create Branch...** and type a name.', 'Run **Checkout to...** to move between branches.']
      },
      { h: 'Send and receive', text: ['Run **Push** to send your versions to a service such as GitHub, and **Pull** to get the versions of others.'] },
      {
        h: 'Free disk space from agent copies',
        pics: [
          { file: 'worktrees-warning', w: 401, h: 110, step: 1, alt: 'A warning that agent copies of this project use 6 GB, with a Free Up Space button.' },
          { file: 'worktrees-free-up', w: 244, h: 318, step: 2, alt: 'The Worktrees list in Source Control with a Free up 4.2 GB button above it.' }
        ],
        text: ['AI agents often make extra copies of a project, called worktrees, and these can grow large. Ferrum tells you when the copies of one project use more than 5 GB.'],
        steps: [
          'Click **Free Up Space** in the warning. Without a warning, open the **...** menu of the chat and choose **Free Up Space from Agent Copies...**.',
          'Source Control lists every copy with its size. Click the **Free up** button above the list. It is there only when something is safe to delete.',
          'Read what will go, then click **Clean Up**.'
        ],
        after: ['To be warned earlier or later, search the settings for `git.agentWorktrees.sizeReminder` and type a number of gigabytes. 0 turns the warning off.'],
        note: 'The button removes only copies whose work is already saved elsewhere. Copies marked **Has work** or **In use** stay.'
      }
    ]
  },
  {
    slug: 'code-help',
    group: 'Everyday work',
    name: 'Help while you code',
    title: 'Get suggestions, errors and rename from language servers | Ferrum docs',
    h1: 'Get suggestions and see mistakes while you code',
    description: 'Set up a language server in the Ferrum editor for completion, error messages, go to definition, rename and formatting.',
    lead: 'Ferrum can suggest code and underline mistakes. For this it uses a helper program for each language, called a language server.',
    sections: [
      {
        h: 'Set it up',
        steps: [
          'Install the language server for your language. Common ones are rust-analyzer (Rust), typescript-language-server (JavaScript and TypeScript), pyright or ty (Python), gopls (Go) and clangd (C and C++).',
          'Open your folder in Ferrum and choose **Trust Folder**. Language servers do not run in a folder you do not trust.',
          'Open a file of that language. Suggestions and errors appear by themselves.'
        ]
      },
      {
        h: 'What you can do',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+Space', 'show suggestions'],
            ['F12', 'go to where something is defined'],
            ['Shift+F12', 'see every place it is used'],
            ['F2', 'rename it everywhere'],
            ['Ctrl+.', 'see quick fixes for a problem'],
            ['F8', 'go to the next problem'],
            ['Ctrl+Shift+M', 'list all problems'],
            ['Shift+Alt+F', 'tidy the layout of the file']
          ]
        }
      },
      { h: 'Tidy the file each time you save', text: ['Press **Ctrl+,**, search for `format on save` and switch it on.'] },
      { h: 'If the colours are missing', text: ['PHP, Vue, Java, C# and Ruby files have no colours yet. Their language servers still work.'] }
    ]
  },
  // ------------------------------------------------------------------ Working with AI
  {
    slug: 'first-chat',
    group: 'Working with AI',
    name: 'Your first AI chat',
    title: 'Set up Claude Code or Codex and start a chat | Ferrum docs',
    h1: 'Set up an AI agent and start your first chat',
    description: 'Connect Claude Code or Codex to the Ferrum editor, sign in, send your first message, add files and pictures, and edit code in place.',
    lead: 'An AI agent can read your project, answer questions and change files for you. Ferrum works with Claude Code and Codex.',
    sections: [
      {
        h: 'What you need',
        text: ['Claude Code and Codex are separate products from Anthropic and OpenAI. You need an account with one of them, and it may cost money. Ferrum never sees your password.']
      },
      {
        h: 'Connect an agent',
        pics: [
          { file: 'agent-choose', w: 442, h: 268, step: 3, alt: 'The chat asking you to choose an agent: Claude Code or Codex.' },
          { file: 'agent-install', w: 442, h: 235, step: 4, alt: 'The chat when Claude Code is not installed, with the Copy Command and Check Again buttons marked.' }
        ],
        steps: [
          'Open a folder and choose **Trust Folder**. Ferrum does not look for agents before that.',
          'Click **Chat** at the top right, or press **Ctrl+Alt+I**.',
          'Pick **Claude Code** or **Codex**.',
          'If it is not installed, Ferrum shows the install command. Click **Copy Command**, run it in a terminal, then click **Check Again**.',
          'If it asks you to sign in, click **Sign In to Claude Code** (or **Sign In to Codex**), follow the steps, then click **I’ve Signed In**.'
        ]
      },
      {
        h: 'Send your first message',
        steps: ['Type in the box at the bottom, for example: `Explain what this project does`.', 'Press **Enter**.', 'If the agent wants to change something, a card asks you first. See [Stay in control](control).'],
      },
      {
        h: 'Give it the right information',
        pics: [
          { file: 'chat-add-file', w: 430, h: 292, alt: 'The list of files that opens when you type @ in the message box.' }
        ],
        list: [
          'Type `@` to choose a file or folder the agent should look at.',
          'Drag a file into the chat, or paste a picture such as a screenshot.',
          'Type `/` to see the agent’s own commands.'
        ]
      },
      {
        h: 'Send another message while it works',
        text: ['Press **Enter** and your message waits until the agent is done. Press **Ctrl+Enter** to send it right away. The stop button ends the work.']
      },
      {
        h: 'Change a piece of code without the chat',
        steps: ['Select the code.', 'Press **Ctrl+I** and say what should change.', 'Read the proposal. **Accept** uses it, **Discard** does not.']
      },
      {
        h: 'Find an old chat',
        text: ['Click **History** at the top of the chat. Choose a chat to continue it. The **+** starts a new one.']
      }
    ]
  },
  {
    slug: 'control',
    group: 'Working with AI',
    name: 'Stay in control',
    title: 'Approve, review and undo what an AI agent does | Ferrum docs',
    h1: 'Approve, check and undo what the agent does',
    description: 'Choose how much an AI agent may do alone, answer permission cards, review every changed file and undo one change or a whole turn in Ferrum.',
    lead: 'You decide how much the agent may do alone. Afterwards you can check each change and take it back.',
    sections: [
      {
        h: 'Choose how much it may do alone',
        pics: [
          { file: 'chat-modes', w: 390, h: 173, alt: 'The list of modes: Manual, Auto-edit, Auto and Plan, each with a short explanation.' }
        ],
        text: ['Click the mode at the bottom of the chat, for example **Manual**. If you are new, stay with **Manual**.'],
        table: {
          head: ['Mode', 'What it means'],
          rows: [
            ['Manual', 'Asks before it changes files or runs commands.'],
            ['Plan (Claude Code) or Read-only (Codex)', 'Reads and answers, and changes nothing.'],
            ['Auto-edit', 'Changes files without asking.'],
            ['Auto', 'Asks far less. Use it only for work you can undo.']
          ]
        }
      },
      {
        h: 'Answer a permission card',
        pics: [
          { file: 'permission-card', w: 410, h: 234, alt: 'A permission card with the Allow Once button marked, next to Deny and the longer answers.' }
        ],
        text: ['A card shows exactly what the agent wants to do. Read it before you answer.'],
        list: [
          '**Allow Once**: yes, this time only.',
          '**Deny**: no. The agent carries on without it.',
          'A card can offer longer answers. For a change to a file, **Allow Edits This Session** stops asking about file changes in this chat, and **Switch to Auto** asks far less from then on.'
        ]
      },
      {
        h: 'After you answer',
        text: ['The card closes and leaves one line, for example **You allowed it** or **You denied it**.']
      },
      {
        h: 'The result card',
        pics: [
          { file: 'chat-result-card', w: 409, h: 164, alt: 'A card in the chat saying one file changed and not tested, with Review, Keep and Undo buttons.' }
        ],
        text: ['When the agent is done and has changed files, one card shows which files and how much changed.'],
        list: [
          '**Review**: see the changes line by line.',
          '**Keep**: you are happy with them.',
          '**Undo**: take back everything this turn changed in your files. Save afterwards to put the files on disk back too.',
          '**Not tested**: the agent ran no check after its change. Hold the mouse over it to read more.'
        ],
        note: 'Undo cannot take back commands the agent ran. The card lists them under **Undo will not undo**.'
      },
      {
        h: 'Check what changed',
        pics: [
          { file: 'review-changes', w: 442, h: 406, step: 3, alt: 'The Review tab listing one changed file, with the Keep button marked.' }
        ],
        steps: [
          'Click **Review** at the top of the chat when the agent is done.',
          'Every changed file is listed. Green lines were added, red lines were removed.',
          'Click **Keep** if you are happy.'
        ],
      },
      {
        h: 'Undo a change',
        list: ['**Revert** beside a piece of text takes back only that piece.', '**Revert File** takes back one file.', '**Revert This Turn** takes back everything since your last message.'],
        note: 'Undo covers files in your folder. It cannot undo commands the agent ran, such as deleting a database or sending an email.'
      },
      {
        h: 'See every step',
        text: ['**Activity**, under the chat, is closed until you click it. It lists each step, and separates what Ferrum saw from what the agent only reported.']
      },
      {
        h: 'Watch it work',
        text: ['Open the **...** menu of the chat and choose **Follow Agent**. Ferrum then shows the file the agent is reading or writing.']
      }
    ]
  },
  {
    slug: 'long-chats',
    group: 'Working with AI',
    name: 'Long chats and handoff',
    title: 'Continue a long AI chat with a handoff | Ferrum docs',
    h1: 'Continue a long chat with a handoff',
    description: 'When an AI chat gets full, use a handoff in the Ferrum editor: a short summary you can edit starts a fresh chat, with the same agent or another.',
    lead: 'An agent can only remember so much of a chat. A handoff writes a short summary and starts fresh from it, so nothing important is lost.',
    sections: [
      { h: 'See how full a chat is', text: ['The small ring at the bottom of the chat shows a percentage. The higher it is, the less room is left. Click it for details.'] },
      {
        h: 'Start fresh',
        pics: [
          { file: 'chat-menu-handoff', w: 340, h: 168, step: 1, alt: 'The chat’s ... menu, with Start Fresh with Handoff marked.' },
          { file: 'handoff-continue', w: 414, h: 128, step: 4, alt: 'The note asking you to review the handoff, with Continue in New Session marked.' }
        ],
        steps: [
          'Open the **...** menu of the chat and choose **Start Fresh with Handoff**.',
          'The agent writes notes, and Ferrum adds which files changed and which commands ran.',
          'Read the document. Change anything that is wrong or missing.',
          'Click **Continue in New Session**. If you have more than one agent, choose who continues.'
        ],
        after: ['The old chat stays in **History**. You can read it but not add to it.']
      },
      {
        h: 'Let Ferrum remind you',
        text: ['Click **File**, then **Preferences: Settings (JSON)**, and add this line. Ferrum then offers a handoff when the chat is 80% full.'],
        code: '"ferrum.agent.handoff.auto": 80'
      },
      { h: 'Keep the summary', text: ['Run **Save Handoff to Project...** to save the document in your folder.'] }
    ]
  },
  {
    slug: 'agent-mode',
    group: 'Working with AI',
    name: 'Agent Mode',
    title: 'Use Agent Mode, a chat-only window | Ferrum docs',
    h1: 'Use Agent Mode, a window with only the chat',
    description: 'Switch the Ferrum editor to Agent Mode: chats at the left, the conversation in the middle and changes at the right. Start chats without a project.',
    lead: 'Agent Mode hides the editor. It is a good choice if you mostly talk to the agent and do not write code yourself.',
    sections: [
      {
        h: 'Switch to it and back',
        pics: [
          { file: 'agent-mode-button', w: 292, h: 40, step: 1, alt: 'The Agent mode button at the top right of the window.' }
        ],
        steps: ['Click **Agent mode** at the top right, or press **Ctrl+Alt+E**.', 'To go back, click **Open in editor** or press **Ctrl+Alt+E** again. The chat stays open.'],
      },
      {
        h: 'Start a chat',
        list: [
          '**New chat** starts one in your project.',
          'Press **Ctrl+Shift+N** for a chat without a project. Ferrum gives it a private folder of its own.',
          '**Projects** lets you open another folder.'
        ]
      },
      { h: 'Check the changes', pics: [{ file: 'agent-mode-changes', w: 440, h: 120, alt: 'The card listing a changed file, with the Keep all, Review and Undo buttons.' }], text: ['When the agent changes files, a card lists them. Choose **Keep all**, **Review** or **Undo**. The **Changes** button shows every line.'] },
      { h: 'Keep your list tidy', text: ['Right-click a chat to pin it, rename it or delete it. **By day** and **By project** change how the list is grouped.'] },
      { h: 'Always start this way', text: ['Press **Ctrl+,**, search for `start in` and choose **Agent Mode**, **IDE** (the editor) or **Ask**.'] }
    ]
  },
  {
    slug: 'routines',
    group: 'Working with AI',
    name: 'Routines',
    title: 'Run an AI task on a schedule with routines | Ferrum docs',
    h1: 'Run a task on a schedule',
    description: 'Create a routine in the Ferrum editor: a message sent to Claude Code or Codex every day, on weekdays or every few hours, with a review of the changes.',
    lead: 'A routine sends the same message to an agent at set times, for example a summary of yesterday’s changes every morning.',
    sections: [
      {
        h: 'Create a routine',
        pics: [
          { file: 'routine-form', w: 388, h: 373, step: 3, alt: 'The New Routine list: name, agent, mode, folder, prompt, schedule and Create Routine.' }
        ],
        steps: [
          'Click the star icon at the left and find **Routines**.',
          'Click **+** (**New Routine...**).',
          'Give it a name, choose the agent and the folder. The folder must be trusted.',
          'Write what the agent should do.',
          'Choose when: every day, on weekdays, on some days, every few hours or once.',
          'Click **Create Routine**.'
        ]
      },
      {
        h: 'Choose a safe mode',
        text: ['Nobody is there to answer questions, so the mode decides what may happen. **Plan** and **Read-only** change nothing. **Auto-edit** may change files in the folder. Anything beyond the mode is refused.']
      },
      { h: 'See what it did', text: ['Right-click the routine. **Show Runs** lists every run, and **Review Changes** shows the files it changed.'] },
      { h: 'Run it now, pause it or change it', text: ['The same menu has **Run Now**, **Pause**, **Change Time...** and **Delete...**.'] },
      { h: 'Good to know', text: ['Each run uses your plan with Claude Code or Codex. If Ferrum was closed at that time the run is missed, unless you switch on **Run if missed** or **Also runs when Ferrum is closed** in the routine.'] }
    ]
  },
  {
    slug: 'customize-agents',
    group: 'Working with AI',
    name: 'Skills, tools and MCP',
    title: 'Add skills, MCP servers, commands and subagents | Ferrum docs',
    h1: 'Teach your agent new things',
    description: 'Add an MCP server, a skill, a command or a subagent for Claude Code and Codex from one view in the Ferrum editor, and switch them on or off.',
    lead: 'You can give an agent new tools and instructions. The Agent Customizations view shows them all in one place.',
    sections: [
      {
        h: 'What the words mean',
        table: {
          head: ['Word', 'Meaning'],
          rows: [
            ['MCP server', 'A tool the agent can use, for example to read your calendar or a database.'],
            ['Skill', 'Instructions for one kind of work, used when they fit.'],
            ['Command', 'A message you use often, started with `/` and a name.'],
            ['Subagent', 'A helper the agent can give a part of the work.'],
            ['Hook', 'A program that runs by itself at certain moments.'],
            ['Instruction file', 'Notes about your project that the agent reads at the start, such as `CLAUDE.md`.']
          ]
        }
      },
      {
        h: 'Add an MCP server',
        pics: [
          { file: 'mcp-server-form', w: 413, h: 210, step: 4, alt: 'The form for a new server with the Save button marked.' }
        ],
        steps: ['Click the star icon at the left.', 'Choose **Add Server...**, then **Paste command or JSON**.', 'Paste the command or the JSON text from the tool’s own instructions, press **Enter** and check the form.', 'Click **Save...**, then choose who it is for, for example **Only me (User)**.', 'Right-click it and choose **Test Server** to see that it works.'],
        note: 'An MCP server is a program that runs on your computer with your rights. Add only ones you trust.'
      },
      { h: 'Create a skill, a command or a subagent', steps: ['In the same view, choose **New Skill...**, **New Command...** or **New Subagent...**.', 'Type a name. Ferrum opens the new file.', 'Write your instructions and save.'] },
      { h: 'Switch something off', text: ['Right-click an item and choose **Disable**, or **Turn Off for This Project** to switch it off in this folder only. A chat that is already open may need a restart to notice.'] },
      { h: 'Use another agent', text: ['Run **Add Agent...** to add any agent that supports the Agent Client Protocol (ACP). Codex and other agents have fewer actions in this view than Claude Code.'] }
    ]
  },
  {
    slug: 'terminal-in-chat',
    group: 'Working with AI',
    name: 'Terminal in chat',
    title: 'Run a terminal in the chat area | Ferrum docs',
    h1: 'Run a terminal in the chat area',
    description: 'Open your own shell beside your AI chats in the Ferrum editor, find it again in History and see which files changed while it ran.',
    lead: 'This is an ordinary terminal that sits with your chats. Afterwards you can see which files changed while it ran.',
    sections: [
      { h: 'Open it', pics: [{ file: 'terminal-in-chat-menu', w: 268, h: 203, step: 2, alt: 'The menu of the + button, with Terminal marked above the AI agents.' }], steps: ['Click **+** at the top of the chat.', 'Choose **Terminal**.', 'Type commands as in any terminal.'] },
      { h: 'See what changed', text: ['Click **Review**. It lists the files in your folder that changed while the terminal ran.'] },
      { h: 'Good to know', list: ['Ferrum does not see or control what you run there.', 'After a restart the chat is still listed in **History**, but its text is gone. It is never saved to disk.'] }
    ]
  },
  // ------------------------------------------------------------------ API keys
  {
    slug: 'add-a-key',
    group: 'API keys',
    name: 'Add your first key',
    title: 'Store an API key safely in the Vault | Ferrum docs',
    h1: 'Store your first API key in the Vault',
    description: 'Save an API key in the Ferrum editor’s encrypted Vault, choose who may use it and keep it out of .env files, chats and AI agents.',
    lead: 'An API key is a password that a program uses for a service, such as a payment or weather service. The Vault keeps your keys encrypted, and an AI agent can use a key without seeing it.',
    sections: [
      {
        h: 'Why not just paste the key in the chat?',
        text: ['Anything in a chat or in a project file can be read by the agent and can end up somewhere you did not plan. With the Vault the agent only knows the key’s **name**. Ferrum makes the request, adds the key itself and hides it if it appears in the answer.']
      },
      {
        h: 'Add a key',
        pics: [
          { file: 'vault-add-key-button', w: 312, h: 48, step: 2, alt: 'The empty Vault with the words Add key marked.' },
          { file: 'vault-add-key-form', w: 413, h: 486, step: 7, alt: 'The Add key form filled in: name, address, hidden key, Sent as, and the Save button marked.' }
        ],
        steps: [
          'Click the Vault icon at the left, or **Vault** at the bottom right.',
          'Click **Add key**.',
          '**Name**: something short that you will say to the agent, for example `weather`.',
          '**Address or curl command**: the service’s address, for example `https://api.example.com/v1`. Your key is only ever sent there. If the service’s website shows an example that starts with `curl`, you can paste that instead.',
          '**Key**: paste the key. It is hidden as you type.',
          '**Sent as**: how the service wants the key. Most use **Bearer token**. The service’s own instructions say which.',
          'Click **Save**.'
        ],
      },
      {
        h: 'The two choices in the form',
        list: [
          '**Let agents in this folder use it**: ticked means AI agents may use the key while this folder is open. Other folders stay off.',
          '**Reads without asking**: on means the agent may look things up without asking you each time. Changes always ask.'
        ]
      },
      { h: 'The first time on Linux', text: ['Ferrum asks you to choose a passphrase of at least 8 characters. Write it down somewhere safe. If you lose it, nobody can open the vault and you must add your keys again.'] },
      { h: 'Change or remove a key', text: ['Click **...** beside the key. **Change key...** stores a new one, and **Remove...** deletes it.'] },
      { h: 'Next', text: ['Now [use the key in a chat](use-a-key).'] }
    ]
  },
  {
    slug: 'use-a-key',
    group: 'API keys',
    name: 'Use a key in a chat',
    title: 'Let an AI agent use an API key it cannot see | Ferrum docs',
    h1: 'Let an agent use a key it cannot see',
    description: 'Ask Claude Code or Codex to call an API by the key’s name. Ferrum adds the key, asks you before changes and records every request.',
    lead: 'Say the key’s name in the chat. Ferrum does the rest.',
    sections: [
      {
        h: 'Use a key',
        pics: [
          { file: 'vault-key-switch', w: 416, h: 65, step: 1, alt: 'A key in the Vault with its switch for this folder turned on.' }
        ],
        steps: [
          'Open the folder where the key is switched on. In the Vault, the switch beside the key shows this.',
          'Start a **new chat**.',
          'Write what you want and name the key, for example: `Use weather to get the forecast for Paris`.',
          'If a card appears, it shows the real address and what will be sent. Read it, then answer.'
        ],
        note: 'The answer from the service does go to the agent. Do not let it read data you would not want it to see.'
      },
      {
        h: 'Who may use this key?',
        pics: [
          { file: 'vault-who-may-use', w: 240, h: 285, alt: 'The card under a key asking who may use it in this folder, with switches for Agents, Vault terminals and Reads without asking.' }
        ],
        text: ['Click a key in the Vault. A card under it has three switches.'],
        table: {
          head: ['Switch', 'What it means'],
          rows: [
            ['Agents', 'AI chats in this folder may use the key.'],
            ['Vault terminals', 'Programs you start in a Vault terminal may use it.'],
            ['Reads without asking', 'Agents may read without a card. This counts in every folder. Changes still ask.']
          ]
        }
      },
      {
        h: 'Ask the agent to set up a key',
        steps: [
          'Write, for example: `Add a key for the staging API`.',
          'The chat shows a row that says the agent proposes a key. Click **Review in Add key…**.',
          'Check the address carefully. Your key will be sent there, and the agent wrote it.',
          'Type the key yourself and save. The agent never sees it.'
        ]
      },
      { h: 'Use keys in Agent Mode', pics: [{ file: 'vault-agent-mode', w: 416, h: 66, alt: 'The Vault in Agent Mode switch at the top of the Vault.' }], text: ['This is off at first. Open the Vault and switch on **Vault in Agent Mode** at the top.'] },
      { h: 'See what was sent', text: ['Click **...** beside the key and choose **Show Log** for a list of its requests: when, which key, which path and the result. Keys are never in the log.'] }
    ]
  },
  {
    slug: 'limit-a-key',
    group: 'API keys',
    name: 'Limit what a key can do',
    title: 'Limit an API key with path rules and a daily budget | Ferrum docs',
    h1: 'Limit what an agent can do with a key',
    description: 'Give an API key a daily number of calls and rules for which addresses an AI agent may read, must ask for or can never open in the Ferrum Vault.',
    lead: 'Two extra safety belts: how often a key may be used, and which parts of a service it may reach.',
    sections: [
      {
        h: 'Set a daily limit',
        pics: [
          { file: 'vault-menu-limits', w: 202, h: 158, step: 1, alt: 'The menu of a key, with Advanced and Path Rules marked.' },
          { file: 'vault-daily-limit', w: 417, h: 78, step: 2, alt: 'The Calls per 24 hours box and the text under it.' }
        ],
        steps: [
          'Click **...** beside the key and choose **Advanced...**.',
          'Scroll down and type a number in **Calls per 24 hours**, for example 100. Empty means no limit.',
          'Click **Save**.'
        ],
        after: ['When the limit is reached, every further call waits for you. Choose **Stop** or **Allow More**.']
      },
      {
        h: 'Choose which addresses it may open',
        pics: [
          { file: 'vault-path-rule', w: 415, h: 100, step: 3, alt: 'One path rule: GET, /customers/*, allow, and the Save button.' }
        ],
        steps: [
          'Click **...** beside the key and choose **Path Rules...**.',
          'In **Add rule**, type a path, for example `/customers/*`, and press **Enter**.',
          'On the new line, choose the method. `GET` means reading.',
          'Choose what happens: **allow** runs without asking, **ask** shows a card, **block** always refuses.',
          'Click **Save**.'
        ],
        table: {
          head: ['Example', 'What it does'],
          rows: [
            ['`GET /customers/*` allow', 'Any single customer can be read without asking.'],
            ['`GET /customers/export` ask', 'The full list needs your yes.'],
            ['`* /admin/**` block', 'Nothing under /admin can be opened.']
          ]
        }
      },
      {
        h: 'How rules work',
        list: [
          '`*` stands for one part of a path. `**` at the end stands for everything below it.',
          'Once a key has rules, a read that no rule allows asks you.',
          'Changes always ask, whatever the rules say.',
          'Some services use one path for everything and put the action in the text of the request. Rules cannot tell those apart, so leave such a key on **ask**.'
        ]
      }
    ]
  },
  {
    slug: 'lock-the-vault',
    group: 'API keys',
    name: 'Lock the Vault',
    title: 'Lock the Vault with Windows Hello or a passphrase | Ferrum docs',
    h1: 'Lock the Vault',
    description: 'Protect the API keys in the Ferrum Vault with Windows Hello, a passphrase or the system’s key store, and lock it again by itself.',
    lead: 'Choose what opens the Vault: your computer’s own key store, a passphrase, or your face, finger or PIN.',
    sections: [
      {
        h: 'The choices',
        table: {
          head: ['Choice', 'What it means'],
          rows: [
            ['Windows Credential Manager, or Keychain on a Mac', 'Opens by itself. Easy, but other programs you run could open it too.'],
            ['Passphrase', 'You type it once each time Ferrum runs. Works everywhere, and is the only choice on Linux.'],
            ['Windows Hello', 'Your face, finger or PIN each time it is unlocked. The strongest choice on Windows.']
          ]
        }
      },
      {
        h: 'Turn on Windows Hello',
        pics: [
          { file: 'vault-windows-hello', w: 416, h: 46, step: 2, alt: 'The Vault with the words Use Windows Hello marked.' }
        ],
        steps: [
          'Set up Windows Hello in the Windows settings first, if you have not.',
          'Open the Vault and click **Use Windows Hello**.',
          'Confirm with your face, finger or PIN.',
          'Ferrum shows a **recovery key**. Save it in a password manager or on paper.',
          'Type its last 4 characters to show that you saved it.'
        ],
        note: 'The recovery key is shown once. You need it if you reset your PIN or move to a new computer. Without it, your keys cannot be opened.'
      },
      { h: 'Use a passphrase instead', text: ['Open the command palette with **Ctrl+Shift+P**, run **Require a Passphrase...** and follow the steps. A lost passphrase cannot be recovered.'] },
      {
        h: 'Lock and unlock',
        pics: [
          { file: 'vault-locked', w: 360, h: 72, alt: 'A locked Vault with Unlock with Windows Hello marked.' }
        ],
        list: [
          'In the Vault view, click **Lock** to close it. To open it again, click the unlock line, for example **Unlock with Windows Hello**.',
          'Run **Lock When Idle...** to lock it by itself after 5, 15 or 60 minutes without use.',
          'While it is locked, an agent’s request is refused and Ferrum offers you **Unlock**. An agent cannot unlock it.'
        ],
      }
    ]
  },
  {
    slug: 'vault-terminal',
    group: 'API keys',
    name: 'Use a key in your own app',
    title: 'Use an API key in your dev server without a .env file | Ferrum docs',
    h1: 'Use a key in your own app, without a .env file',
    description: 'Start your dev server in a Vault terminal and it can read an API through Ferrum, while the real key stays in the Vault and out of your .env file.',
    lead: 'Your app calls an address that Ferrum gives it. Ferrum adds the key and passes the request on, so the key is never in your code or your .env file.',
    sections: [
      {
        h: 'How it works',
        text: ['This guide uses a weather service as its example. The key is called `weather` in the Vault, and the app reads two settings:'],
        list: ['`WEATHER_BASE_URL`: where to send requests. In a Vault terminal this is a local address of Ferrum.', '`WEATHER_API_KEY`: a fake key. It is only there for apps that refuse to start without one.'],
        code: 'Your app  ->  Ferrum (adds the real key)  ->  weather service',
        after: ['Your code uses those two names and never needs to know that Ferrum is there.']
      },
      {
        h: 'Will it work for my app?',
        list: [
          'Your app must read the service’s address from a setting (an environment variable). If it is written in the code, step 1 below shows the change.',
          'The call must come from the server side of your app. A web page cannot call the address itself: see **Vite and React** below.',
          'It works for reading. Requests that change something are refused for now.',
          'It works in WSL, SSH and container folders too. If the connection drops, reconnect and open a new Vault terminal.'
        ],
        note: 'Vault terminals are not in Ferrum 0.1.3. They come with the next version.'
      },
      {
        h: '1. Read the address from a setting',
        text: ['Find the place in your code that calls the service. If the address is written there, replace it with the setting:'],
        code: '// before\nfetch(\'https://api.weather.example/v1/forecast?city=Paris\', {\n  headers: { Authorization: `Bearer ${process.env.WEATHER_API_KEY}` }\n});\n\n// after\nfetch(`${process.env.WEATHER_BASE_URL}/v1/forecast?city=Paris`, {\n  headers: { Authorization: `Bearer ${process.env.WEATHER_API_KEY}` }\n});',
        after: ['The part after the setting is the path, added to the address you saved with the key. If you saved `https://api.weather.example/v1`, leave `/v1` out here.'],
        note: 'Join the two with text, as above. `new URL(\'/v1/forecast\', base)` throws away part of the address, and you get a 404.'
      },
      {
        h: '2. Tell Ferrum the names',
        pics: [
          { file: 'vault-menu-dev', w: 202, h: 234, step: 2, alt: 'The menu of a key, with Use in Dev Server marked.' },
          { file: 'vault-dev-name', w: 490, h: 81, step: 3, alt: 'The box asking for the name your program reads the address from, filled with WEATHER_BASE_URL.' }
        ],
        steps: [
          'Add the key to the Vault. See [Add your first key](add-a-key).',
          'Click **...** beside the key and choose **Use in Dev Server...**.',
          'Type the name your app uses for the address, here `WEATHER_BASE_URL`.',
          'Type the name it uses for the key, here `WEATHER_API_KEY`, or leave it empty. Ferrum puts a fake key in it.',
          'When Ferrum asks to let Vault terminals use the key, choose **Turn On**.',
          'Delete the real key from your `.env` file. Do this before you start the app: a real key sent by the app ends the access of that terminal.'
        ]
      },
      {
        h: '3. Start your dev server',
        pics: [
          { file: 'vault-terminal-button', w: 244, h: 62, step: 1, alt: 'The New Vault Terminal button above the list of keys.' }
        ],
        steps: ['Open the Vault and click **New Vault Terminal**. You also find it under the arrow beside **+** in the terminal panel, and in the **Terminal** menu.', 'Check it first: `curl "$WEATHER_BASE_URL/v1/forecast?city=Paris"`. In PowerShell: `curl.exe "$env:WEATHER_BASE_URL/v1/forecast?city=Paris"`. You should see the answer of the service.', 'In the same terminal, start your app as usual, for example `npm run dev`.', 'Leave that terminal open. When you close it, the access ends. Next time, only this step is needed.']
      },
      {
        h: 'Example: Node.js',
        text: ['For example in `forecast.mjs`. Start it in the Vault terminal with `node forecast.mjs`.'],
        code: 'const answer = await fetch(`${process.env.WEATHER_BASE_URL}/v1/forecast?city=Paris`, {\n  headers: { Authorization: `Bearer ${process.env.WEATHER_API_KEY}` }\n});\nconsole.log(answer.status, await answer.json());'
      },
      {
        h: 'Example: Express',
        code: 'app.get(\'/forecast\', async (req, res) => {\n  const answer = await fetch(`${process.env.WEATHER_BASE_URL}/v1/forecast?city=Paris`, {\n    headers: { Authorization: `Bearer ${process.env.WEATHER_API_KEY}` }\n  });\n  res.status(answer.status).json(await answer.json());\n});',
        after: ['Your page then calls `/forecast` on your own server.']
      },
      {
        h: 'Example: NestJS',
        text: ['Put the call in a service, `forecast.service.ts`. Start the app in the Vault terminal with `npm run start:dev`.'],
        code: 'import { HttpException, Injectable } from \'@nestjs/common\';\n\n@Injectable()\nexport class ForecastService {\n  async get(city: string) {\n    const url = `${process.env.WEATHER_BASE_URL}/v1/forecast?city=${encodeURIComponent(city)}`;\n    const answer = await fetch(url, {\n      headers: { Authorization: `Bearer ${process.env.WEATHER_API_KEY}` }\n    });\n    if (!answer.ok) throw new HttpException(await answer.text(), answer.status);\n    return answer.json();\n  }\n}',
        after: ['Then use it in a controller as usual: `return this.forecast.get(\'Paris\')`.']
      },
      {
        h: 'Example: Python',
        text: ['With the `requests` package. Start it in the Vault terminal with `python forecast.py`.'],
        code: 'import os\nimport requests\n\nanswer = requests.get(\n    os.environ["WEATHER_BASE_URL"] + "/v1/forecast",\n    params={"city": "Paris"},\n    headers={"Authorization": "Bearer " + os.environ["WEATHER_API_KEY"]},\n    timeout=30,\n)\nprint(answer.status_code, answer.json())'
      },
      {
        h: 'Example: Python with FastAPI',
        text: ['In `main.py`. Start it in the Vault terminal with `uvicorn main:app --reload`. Flask and Django make the call the same way.'],
        code: 'import os\nimport requests\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\n\n@app.get("/forecast")\ndef forecast(city: str = "Paris"):\n    answer = requests.get(\n        os.environ["WEATHER_BASE_URL"] + "/v1/forecast",\n        params={"city": city},\n        headers={"Authorization": "Bearer " + os.environ["WEATHER_API_KEY"]},\n        timeout=30,\n    )\n    if not answer.ok:\n        raise HTTPException(answer.status_code, answer.text)\n    return answer.json()'
      },
      {
        h: 'Example: Next.js',
        text: ['Put the call in a route, for example `app/api/forecast/route.js`. It runs on the server.'],
        code: 'export async function GET() {\n  const answer = await fetch(`${process.env.WEATHER_BASE_URL}/v1/forecast?city=Paris`, { cache: \'no-store\' });\n  return Response.json(await answer.json(), { status: answer.status });\n}',
        after: ['Your page calls `/api/forecast`. Do not start the name with `NEXT_PUBLIC_`: that would hand it to the browser.']
      },
      {
        h: 'Example: Vite and React',
        text: ['A React page runs in the browser, and Ferrum refuses requests from web pages. Let the Vite dev server make the call. In `vite.config.js`:'],
        code: 'import { defineConfig } from \'vite\';\n\nexport default defineConfig({\n  // keep your plugins here\n  server: {\n    proxy: {\n      \'/api\': {\n        target: process.env.WEATHER_BASE_URL,\n        changeOrigin: true,\n        rewrite: path => path.replace(/^\\/api/, \'\'),\n        configure: proxy => {\n          // the browser\'s own headers must not go along\n          proxy.on(\'proxyReq\', req => {\n            for (const name of req.getHeaderNames()) {\n              if (/^(origin|referer|cookie|sec-fetch-)/.test(name)) req.removeHeader(name);\n            }\n          });\n        }\n      }\n    }\n  }\n});',
        after: ['In your page, call `fetch(\'/api/v1/forecast?city=Paris\')`.'],
        note: 'This is for development only. The proxy does not exist in the finished site, so your live site needs a server of its own for these calls.'
      },
      {
        h: 'When you put your app online',
        text: ['Ferrum is only for your own computer. On the real server, set `WEATHER_BASE_URL` to the real address and `WEATHER_API_KEY` to the real key, in the settings of your host. The code stays the same, so keep the `Authorization` line in it.']
      },
      {
        h: 'If it does not work',
        table: {
          head: ['You see', 'What to do'],
          rows: [
            ['404', 'The key is not switched on for this folder, its name is wrong, or the path is not one of the service. Try the `curl` line from step 3.'],
            ['403', 'Read the message. The call came from a web page, the request would change something, or the key is set to ask first.'],
            ['423', 'The Vault is locked. Unlock it and try again.'],
            ['“Vault (ended)” in the title', 'Your app sent the real key itself. Delete it from `.env` and open a new Vault terminal.'],
            ['`undefined` in the address', 'The app runs in a normal terminal, or the terminal was open before step 2. Open a new Vault terminal.'],
            ['The app still uses the old address', 'Most tools prefer the terminal’s address over the one in `.env`, but some are set up the other way. Delete the address from `.env` too.']
          ]
        },
        note: 'On Windows and macOS, other programs on your computer that learn the address can use it while the terminal is open. They still never get the key.'
      }
    ]
  },
  // ------------------------------------------------------------------ Going further
  {
    slug: 'remote',
    group: 'Going further',
    name: 'WSL, SSH and containers',
    title: 'Open a folder in WSL, over SSH or in a container | Ferrum docs',
    h1: 'Work in WSL, on another computer or in a container',
    description: 'Open a project that lives in WSL, on an SSH server or in a Docker container with the Ferrum editor. The window stays on your computer.',
    lead: 'Your project can live somewhere else while the Ferrum window stays on your computer.',
    sections: [
      {
        h: 'Open a folder in WSL',
        text: ['WSL is Linux inside Windows. It must be installed already.'],
        steps: [
          'Press **Ctrl+Shift+P** and run **Connect to WSL**.',
          'The first time, Ferrum asks to download a small helper. Agree.',
          'Click **File**, then **Open Folder...**, and choose your Linux folder.'
        ],
        after: ['Already opened the folder from Windows? Run **Reopen Folder in WSL**. It is much faster that way.']
      },
      {
        h: 'Connect to another computer with SSH',
        steps: ['Run **Add New SSH Host...** and enter the address, for example `me@server.example.com`.', 'Run **Connect to Host...** and choose it.', 'Open a folder there.'],
        after: ['Your system’s own `ssh` handles passwords and keys. Ferrum does not store them.']
      },
      { h: 'Open a running container', text: ['Start the container with Docker or Podman, then run **Attach to Running Container...**.'] },
      { h: 'Come back', text: ['**Recent Remotes...** lists the places you have been. **Close Remote Connection** ends the connection. The far left of the status bar shows where you are.'] },
      { h: 'AI agents there', text: ['The agent runs where the folder is, so Claude Code or Codex must be installed there too.'] }
    ]
  },
  {
    slug: 'together',
    group: 'Going further',
    name: 'Work together',
    title: 'Edit files together in real time | Ferrum docs',
    h1: 'Edit files together',
    description: 'Share a folder from the Ferrum editor with a link, approve each person, edit the same files live and follow each other’s cursor.',
    lead: 'Share your folder with a link and work in the same files at the same time. This feature is experimental and off at first.',
    sections: [
      { h: 'Switch it on', steps: ['Press **Ctrl+Shift+X** and find **Collaboration** under Built-in.', 'Click **Enable**. Everyone who joins needs this too.'] },
      {
        h: 'Invite someone',
        pics: [
          { file: 'share-start', w: 436, h: 238, step: 2, alt: 'The Share button and its panel, with Start session and Start read-only.' },
          { file: 'share-copy-link', w: 424, h: 148, step: 3, alt: 'The session panel with the invitation link and the Copy link button marked.' }
        ],
        steps: [
          'Open your folder and click **Share** at the top.',
          'Choose **Start session**, or **Start read-only** if others should only look.',
          'Click **Copy link** and send it to the person.',
          'When they ask to join, compare the security code with them, then accept.'
        ],
        note: 'Everyone you accept can read the shared folder. Invite only people you trust. You both need the same network, a Tailscale network or SSH.'
      },
      { h: 'Join someone', steps: ['Copy the link you received.', 'Run **Join Collaboration Session...** and paste it.', 'Wait until the other person accepts.'] },
      { h: 'During a session', list: ['**Follow Participant...** moves your view along with someone.', '**Guests can edit** decides if others may type.', 'Only the host’s computer saves files and runs AI agents.', '**End session** stops sharing for everyone.'] }
    ]
  },
  {
    slug: 'features',
    group: 'Going further',
    name: 'Switch parts on or off',
    title: 'Switch features on or off and add components | Ferrum docs',
    h1: 'Switch parts of Ferrum on or off',
    description: 'Turn Agents, the Vault, Collaboration, remote folders and language servers on or off in the Ferrum editor, and install optional components.',
    lead: 'Do not need something? Switch it off, and it disappears from the window. No restart needed.',
    sections: [
      {
        h: 'Switch a feature on or off',
        pics: [
          { file: 'features-list', w: 248, h: 270, step: 2, alt: 'The Built-in list, each feature with a Disable button.' }
        ],
        steps: ['Press **Ctrl+Shift+X**, or run **Features**.', 'Under **Built-in**, click **Enable** or **Disable** beside the feature.'],
        table: {
          head: ['Feature', 'What it gives you'],
          rows: [
            ['Agents', 'The AI chat, Agent Mode, routines and review.'],
            ['Terminal in chat', 'A terminal in the chat area. Needs Agents.'],
            ['Vault', 'Safe storage for API keys.'],
            ['Collaboration', 'Editing together. Off at first.'],
            ['Remote development', 'Folders in WSL, over SSH and in containers.'],
            ['Language servers', 'Suggestions and error messages for code.']
          ]
        }
      },
      { h: 'Add optional components', text: ['The same list has extra parts, such as colours for more languages and icons. Click **Install** beside one. Ferrum downloads something only when you ask.'] },
      { h: 'Can I install VS Code extensions?', text: ['No. Ferrum has no extensions. VS Code **themes** do work: see [Theme and text size](look).'] },
      { h: 'Update Ferrum', text: ['Ferrum does not update by itself yet. Download the new version from the [Download](download) page and install it over the old one. Your settings stay.'] }
    ]
  },
  // ------------------------------------------------------------------ Help
  {
    slug: 'shortcuts',
    group: 'Help',
    name: 'Keyboard shortcuts',
    title: 'Keyboard shortcuts of the Ferrum editor | Ferrum docs',
    h1: 'Keyboard shortcuts',
    description: 'The most useful keyboard shortcuts of the Ferrum editor for files, editing, search, code, the terminal and AI chats, and how to change them.',
    lead: 'The most useful ones. They are the same as in VS Code on Windows and Linux. You never need them: Ctrl+Shift+P finds every command.',
    sections: [
      {
        h: 'Every day',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+Shift+P', 'find any command'],
            ['Ctrl+P', 'open a file by name'],
            ['Ctrl+S', 'save'],
            ['Ctrl+W', 'close the tab'],
            ['Ctrl+Shift+T', 'open the closed tab again'],
            ['Ctrl+,', 'open Settings'],
            ['Ctrl+K, then Ctrl+T', 'change the colour theme']
          ]
        }
      },
      {
        h: 'Move around',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+Shift+E', 'show your files'],
            ['Ctrl+Shift+F', 'search the whole folder'],
            ['Ctrl+Shift+G', 'show Source Control'],
            ['Ctrl+`', 'show or hide the terminal'],
            ['Ctrl+G', 'go to a line number'],
            ['Alt+Left', 'go back to where you were']
          ]
        }
      },
      {
        h: 'AI chat',
        table: {
          head: ['Press', 'To'],
          rows: [
            ['Ctrl+Alt+I', 'open the chat'],
            ['Ctrl+L', 'start a new chat (while you are in the chat)'],
            ['Ctrl+I', 'change the selected code'],
            ['Ctrl+Enter', 'send now, while the agent works'],
            ['Ctrl+Alt+E', 'switch between the editor and Agent Mode']
          ]
        }
      },
      {
        h: 'Change a shortcut',
        text: ['Click **File**, then **Preferences: Keyboard Shortcuts (JSON)**. The file has the same form as in VS Code. This example opens a new terminal with Ctrl+Alt+T:'],
        code: '[\n  { "key": "ctrl+alt+t", "command": "workbench.action.terminal.new" }\n]'
      }
    ]
  },
  {
    slug: 'words',
    group: 'Help',
    name: 'Words explained',
    title: 'Words used in Ferrum, explained simply | Ferrum docs',
    h1: 'Words explained',
    description: 'Simple explanations of the words you meet in the Ferrum editor: agent, API key, branch, commit, MCP, terminal, WSL and more.',
    lead: 'Short explanations of the words you will meet in Ferrum and in these docs.',
    sections: [
      {
        h: 'The words',
        table: {
          head: ['Word', 'Meaning'],
          rows: [
            ['Agent', 'An AI program that can read your files, answer and do work, such as Claude Code or Codex.'],
            ['API', 'A way for programs to talk to a service, such as a payment or weather service.'],
            ['API key', 'A password a program uses for an API. Anyone who has it can use the service as you.'],
            ['Branch', 'A separate line of work in git.'],
            ['Command palette', 'The box that finds every command. Press Ctrl+Shift+P.'],
            ['Commit', 'A saved version of your project in git.'],
            ['Diff', 'The old and the new text shown together, so you see what changed.'],
            ['Environment variable', 'A setting a program reads when it starts.'],
            ['Folder or project', 'The place on your computer where your files are.'],
            ['Language server', 'A helper program that knows one programming language.'],
            ['MCP server', 'An extra tool an agent can use.'],
            ['SSH', 'A safe way to use another computer over a network.'],
            ['Terminal', 'A place where you type commands.'],
            ['Token', 'A piece of a word. AI services count their use in tokens.'],
            ['Turn', 'One message from you and all the work the agent does for it.'],
            ['Vault', 'The part of Ferrum that keeps your API keys encrypted.'],
            ['WSL', 'Linux inside Windows.'],
            ['Worktree', 'An extra copy of a git project, often made by an agent.']
          ]
        }
      }
    ]
  },
  {
    slug: 'troubleshooting',
    group: 'Help',
    name: 'Something is not working',
    title: 'Fix common problems in the Ferrum editor | Ferrum docs',
    h1: 'Something is not working',
    description: 'Fixes for common problems in the Ferrum editor: Windows warnings, an agent that is not found, sign-in, missing suggestions, git and the Vault.',
    lead: 'Find what you see in the list and try the steps below it.',
    sections: [
      { h: 'Windows or macOS warns about the file', text: ['The files are not signed yet. On Windows choose **More info**, then **Run anyway**. On a Mac, right-click the app and choose **Open**. Download Ferrum only from the [Download](download) page.'] },
      {
        h: '“Claude Code was not found” or “Codex was not found”',
        steps: ['Install the agent with the command Ferrum shows.', 'Click **Check Again**.', 'Still not found? Close Ferrum and start it again, so it notices the new program.', 'Is your folder in WSL or on another computer? Then install the agent there.']
      },
      { h: 'The agent asks you to sign in', text: ['Run `claude` in a terminal and type `/login`, or run `codex login` for Codex. Go back to the chat and click **I’ve Signed In**.'] },
      { h: 'The chat or suggestions do not start', pics: [{ file: 'restricted-mode', w: 480, h: 80, alt: 'The bottom of the window with Restricted Mode marked.' }], text: ['Look at the bottom of the window. If it says **Restricted Mode**, click it and trust the folder. If the chat icon is missing, switch on **Agents**: see [Switch parts on or off](features).'] },
      { h: 'The agent cannot use my key', list: ['Is the Vault unlocked?', 'Is the switch beside the key on, for this folder?', 'Did you start a new chat after you added the key?', 'In Agent Mode, is **Vault in Agent Mode** on?'] },
      { h: 'Git refuses to open my folder', text: ['Git does this when the folder belongs to another user, for example a WSL folder opened from Windows. Choose **Reopen in WSL**, or **Trust this repository for Git** if it is yours.'] },
      { h: 'The file list is out of date', text: ['Run **Refresh Explorer**. This can happen after thousands of files change at once.'] },
      { h: 'A key combination types a strange letter', text: ['On many European keyboards Ctrl+Alt is the same as AltGr. Choose another key: see [Keyboard shortcuts](shortcuts).'] },
      { h: 'Still stuck?', text: ['[Report the problem on GitHub](issue). Say what you did, what you expected and what happened. Click **Help**, then **About**, for your version. Never include an API key.'] }
    ]
  }
];

const NEXT = import.meta.env.VITE_DOCS_NEXT === '1';

export const DOCS: Doc[] = ALL.filter(d => !d.next || NEXT).map(d => ({ ...d, sections: d.sections.filter(x => (x.next ? NEXT : x.was ? !NEXT : true)) }));
