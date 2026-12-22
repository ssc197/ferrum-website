import type { ComponentType } from 'react';
import Layout from './Layout';
import { DOCS } from './docs';
import type { PageId, RouteId } from './routes';
import { DocPage, DocsHome } from './pages/Docs';
import Home from './pages/Home';
import {
  AgentModePage,
  AgentsPage,
  ChangelogPage,
  ComparePage,
  CustomizationPage,
  DownloadPage,
  FaqPage,
  HandoffPage,
  NotFoundPage,
  PerformancePage,
  RemotePage,
  TerminalPage,
  VaultPage,
  VsCodePage
} from './pages/Pages';

const PAGES: Record<PageId, ComponentType> = {
  home: Home,
  docs: DocsHome,
  vscode: VsCodePage,
  agents: AgentsPage,
  customization: CustomizationPage,
  handoff: HandoffPage,
  vault: VaultPage,
  terminal: TerminalPage,
  agentMode: AgentModePage,
  performance: PerformancePage,
  compare: ComparePage,
  remote: RemotePage,
  download: DownloadPage,
  changelog: ChangelogPage,
  faq: FaqPage,
  notFound: NotFoundPage
};

export default function App({ route }: { route: RouteId }) {
  const doc = route.startsWith('doc:') ? DOCS.find(d => `doc:${d.slug}` === route) : undefined;
  if (doc) {
    return (
      <Layout id={route}>
        <DocPage doc={doc} />
      </Layout>
    );
  }
  const Page = PAGES[route as PageId] ?? NotFoundPage;
  return (
    <Layout id={route}>
      <Page />
    </Layout>
  );
}
