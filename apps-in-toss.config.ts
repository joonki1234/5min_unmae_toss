import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: '5min-unmae',
  permissions: [],
  navigationBar: {
    withBackButton: false,
    withHomeButton: false,
    withTitle: true,
    theme: 'light',
  },
  webView: {
    pullToRefreshEnabled: false,
  },
  webBundleDir: 'dist',
});
