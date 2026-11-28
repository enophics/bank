import { bindings, defineConfig, exports, triggers } from "cf/config"

// Public multi-tenant Slack app at enophic.com/labs/bank. One Workspace Durable Object per Slack team.
// Secrets live only on the Worker: SLACK_CLIENT_ID, SLACK_CLIENT_SECRET, SLACK_SIGNING_SECRET, SESSION_SECRET.
export default defineConfig(() => ({
  accountId: "15d29c8639fd3733b1b5486a2acfd968",
  worker: {
    name: "bank",
    compatibilityDate: "2026-09-08",
    entrypoint: "./src/server/worker.ts",
    assets: { runWorkerFirst: true },
    env: {
      ASSETS: bindings.assets(),
      WORKSPACES: bindings.durableObject({ worker: "bank", exportName: "Workspace" }),
      PUBLIC_URL: bindings.text("https://enophic.com/labs/bank"),
      SLACK_CLIENT_ID: bindings.secret(),
      SLACK_CLIENT_SECRET: bindings.secret(),
      SLACK_SIGNING_SECRET: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
    },
    exports: {
      Workspace: exports.durableObject({ storage: "sqlite" }),
    },
    triggers: [
      triggers.fetch({ pattern: "enophic.com/labs/bank", zone: "enophic.com" }),
      triggers.fetch({ pattern: "enophic.com/labs/bank/*", zone: "enophic.com" }),
    ],
    observability: { enabled: true },
    workersDev: false,
    previewUrls: false,
  },
}))
