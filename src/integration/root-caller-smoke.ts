// Real-bwrap check for a provider whose host process is root, as an agent in
// a container usually is. bwrap makes a user namespace only for a caller that
// needs one, so root's sandbox stays in root's own user namespace, and a
// command has to join the sandbox without joining a user namespace.
//
// Run as root, calling tsx directly so that pnpm does not act on the install as root:
//   sudo env "PATH=$PATH" ./node_modules/.bin/tsx src/integration/root-caller-smoke.ts

import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createBwrapSandboxProviderDefinition } from "../index.js";

async function main(): Promise<void> {
  assert.equal(process.getuid?.(), 0, "this check is for a root caller: run it as root");

  const appRoot = await mkdtemp(path.join(os.tmpdir(), "bwrap-root-smoke-"));
  const storagePath = path.join(appRoot, ".eve", "sandbox-cache");
  const environment = createBwrapSandboxProviderDefinition().environment({ runTimeoutMs: 20_000 });
  try {
    const artifact = await environment.prepare({
      storagePath,
      log: () => {},
      templateKey: () => "root-smoke",
      async populate() {},
    });
    const ctx = { kind: "session" as const, session: { id: "root-1" }, storagePath };
    const { connection, state } = await environment.start(ctx, undefined, artifact);
    const run = async (command: string) => {
      const child = await connection.spawn({ command, env: {}, workingDirectory: "/workspace" });
      const [stdout, stderr, exit] = await Promise.all([
        new Response(child.stdout).text(),
        new Response(child.stderr).text(),
        child.wait(),
      ]);
      return { exitCode: exit.exitCode, stdout, stderr };
    };
    try {
      const first = await run(
        "echo carried > /tmp/note; sleep 300 > /dev/null 2>&1 & echo $! > /tmp/bg.pid",
      );
      assert.equal(
        first.exitCode,
        0,
        `a root caller's command did not join its sandbox: ${first.stderr}`,
      );
      const second = await run('cat /tmp/note && kill -0 "$(cat /tmp/bg.pid)" && echo alive');
      assert.equal(second.stdout, "carried\nalive\n", second.stderr);
    } finally {
      await connection.stop();
      await environment.onSessionEnd(ctx, state, { reason: "deleted" });
    }
    console.log("ROOT CALLER SMOKE OK");
  } finally {
    await rm(appRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
