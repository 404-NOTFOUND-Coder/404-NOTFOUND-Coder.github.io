import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { publishedWorks } from "../scripts/published-workflows.mjs";

const expectedCount = 42 + publishedWorks.length;

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the workflow library", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>AI 工作流模板库<\/title>/i);
  assert.match(html, /把看过的方法，变成能直接运行的工作流/);
  assert.match(html, new RegExp(`${expectedCount}(?:<!-- -->)? 个真实工作流`));
  assert.match(html, /AI都弄好了，为什么还等我确认？/);
  assert.match(html, /30页资料，怎么用 AI 10 分钟整理成汇报/);
  assert.match(html, /src="\/covers\/shorter-prompts\.png"/);
  assert.match(html, /https:\/\/www\.xiaohongshu\.com\/user\/profile\/5fce0771000000000100574e/);
  assert.match(html, /https:\/\/hits\.sh\/404-notfound-coder\.github\.io\.svg\?view=today-total/);
  assert.doesNotMatch(html, /\/_next\/image\?url=/);
  assert.doesNotMatch(html, /SkeletonPreview|react-loading-skeleton|Your site is taking shape/);
});

test("ships all generated template downloads", async () => {
  const catalog = JSON.parse(await readFile(new URL("../app/catalog.generated.json", import.meta.url), "utf8"));
  assert.equal(catalog.length, expectedCount);
  assert.equal(new Set(catalog.map(item => item.slug)).size, expectedCount);
  const recent = new Map(publishedWorks.map(item => [item.slug, item]));
  for (const item of catalog) {
    const published = recent.get(item.slug);
    if (!published) {
      assert.ok(item.sourceDate <= "2026-09-26");
      continue;
    }
    assert.equal(item.sourceDate, published.sourceDate);
    assert.equal(item.title, published.title);
    const prompt = await readFile(new URL(`../public${item.promptUrl}`, import.meta.url), "utf8");
    const skill = await readFile(new URL(`../public${item.skillUrl}`, import.meta.url), "utf8");
    assert.ok(prompt.includes(item.prompt));
    assert.ok(skill.includes(`name: ${item.slug}\n`));
    for (const rule of [...published.steps, ...published.guardrails]) {
      assert.ok(item.prompt.includes(rule) && skill.includes(rule));
    }
    recent.delete(item.slug);
  }
  assert.equal(recent.size, 0);
  assert.ok(catalog.every((item) => /^\d{4}-\d{2}-\d{2}$/.test(item.sourceDate)));

  await Promise.all(
    catalog.flatMap((item) => [
      access(new URL(`../public${item.promptUrl}`, import.meta.url)),
      access(new URL(`../public${item.skillUrl}`, import.meta.url)),
      access(new URL(`../public${item.bundleUrl}`, import.meta.url)),
    ]),
  );

  await access(new URL("../public/ai-workflow-library-all.zip", import.meta.url));
});

test("does not publish original source notes", async () => {
  const catalog = JSON.parse(await readFile(new URL("../app/catalog.generated.json", import.meta.url), "utf8"));
  assert.ok(catalog.every((item) => !("sourceUrl" in item)));
  const html = await (await render()).text();
  assert.doesNotMatch(html, /原始笔记|查看原始笔记/);
});
