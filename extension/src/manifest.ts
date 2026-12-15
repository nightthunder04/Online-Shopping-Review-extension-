import type { ManifestV3Export } from '@crxjs/vite-plugin';
const manifest: ManifestV3Export = {
  manifest_version: 3,
  name: 'Smart Shopping Safety Checker',
  version: '1.0.0',
  description: 'Evidence-aware shopping website risk estimates. Never blocks purchases.',
  action: { default_popup: 'index.html', default_title: 'Shopping Safety Checker' },
  permissions: ['activeTab', 'storage'],
  host_permissions: ['http://localhost:3000/*'],
  background: { service_worker: 'src/background.ts', type: 'module' },
  content_scripts: [{ matches: ['http://*/*', 'https://*/*'], js: ['src/content.ts'], run_at: 'document_idle' }]
};
export default manifest;
