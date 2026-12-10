import assert from "node:assert";
import { describe, it } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SITE = join(ROOT, "site");
const DOCS = join(ROOT, "docs");

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

function htmlRel(href) {
  // Resolve site-relative links like ollama.html from within site/
  return join(SITE, href.replace(/#.*$/, ""));
}

const PAGES = ["index.html", "ollama.html", "free-tiers.html", "prompt-setup.html", "tool-list.html"];
const DOC_FILES = ["ollama-setup.md", "free-tiers.md", "prompt-setup.md", "printable-tool-list.md"];

describe("site pages exist", () => {
  for (const page of PAGES) {
    it(`has ${page}`, () => {
      assert.ok(existsSync(join(SITE, page)), `${page} should exist`);
    });
  }
});

describe("site pages link to each other with working local links", () => {
  for (const page of PAGES) {
    it(`${page} links only to existing site pages`, () => {
      const content = read(`site/${page}`);
      const linkRegex = /href="([^"]+)"/g;
      let match;
      while ((match = linkRegex.exec(content)) !== null) {
        const href = match[1];
        if (href.startsWith("http") || href.startsWith("mailto")) continue;
        if (href.endsWith(".css")) continue;
        assert.ok(
          existsSync(htmlRel(href)),
          `${page} has a broken local link: ${href}`
        );
      }
    });
  }
});

describe("site pages have required structure", () => {
  for (const page of PAGES) {
    it(`${page} has a title, nav, main content, footer, and Asdale Dynamics credit`, () => {
      const content = read(`site/${page}`);
      assert.ok(/<title>.*<\/title>/.test(content), `${page} should have a title`);
      assert.ok(/<nav>/.test(content), `${page} should have a nav`);
      assert.ok(/<main/.test(content), `${page} should have a main`);
      assert.ok(/<footer>/.test(content), `${page} should have a footer`);
      assert.ok(/Asdale Dynamics, LLC/.test(content), `${page} should credit Asdale Dynamics, LLC`);
    });
  }
});

describe("CSS asset exists", () => {
  it("site/assets/style.css exists", () => {
    assert.ok(existsSync(join(SITE, "assets", "style.css")), "style.css should exist");
    const css = read("site/assets/style.css");
    assert.ok(css.length > 0, "style.css should not be empty");
  });
});

describe("docs exist and are substantive", () => {
  for (const doc of DOC_FILES) {
    it(`${doc} exists with real content and local links`, () => {
      const content = read(`docs/${doc}`);
      assert.ok(content.length > 500, `${doc} should be substantive`);
      assert.ok(/\]\([\w\-]+\.md\)/.test(content), `${doc} should contain local markdown links`);
    });
  }

  it("docs total at least 3000 words", () => {
    let total = 0;
    for (const doc of DOC_FILES) {
      total += read(`docs/${doc}`).split(/\s+/).filter((w) => w.length > 0).length;
    }
    assert.ok(total >= 3000, `docs should total at least 3000 words, got ${total}`);
  });
});

describe("README", () => {
  const readme = read("README.md");

  it("has a Usage section with copy-paste commands", () => {
    assert.ok(/^## Usage/m.test(readme), "README should have a Usage section");
    assert.ok(/```/.test(readme.slice(readme.search(/^## Usage/m))), "Usage section should contain copy-paste commands");
  });

  it("credits Asdale Dynamics, LLC", () => {
    assert.ok(/Asdale Dynamics, LLC/.test(readme), "README should credit Asdale Dynamics, LLC");
  });

  it("has no TODO or placeholder markers", () => {
    assert.ok(!/TODO|FIXME|placeholder|Lorem ipsum/.test(readme), "README should have no stubs or placeholders");
  });
});

describe("LICENSE", () => {
  const license = read("LICENSE");

  it("is MIT with the exact copyright line", () => {
    assert.ok(/^MIT License$/m.test(license), "LICENSE should start with MIT License");
    const exactLine = "Copyright (c) 2026 Asdale Dynamics, LLC";
    assert.ok(license.includes(exactLine), `LICENSE must contain the exact line: ${exactLine}`);
    assert.ok(
      license.split("\n").some((l) => l.trim() === exactLine),
      `LICENSE must contain the exact line on its own line: ${exactLine}`
    );
  });
});

describe("no .github/workflows", () => {
  it("has no GitHub Actions workflow files", () => {
    assert.ok(!existsSync(join(ROOT, ".github", "workflows")), "no .github/workflows directory");
  });
});

describe("no secrets or personal data", () => {
  const docFiles = DOC_FILES.map((f) => join(DOCS, f));
  const pageFiles = PAGES.map((f) => join(SITE, f));
  const files = ["README.md", "LICENSE", "idea.md", "site/assets/style.css", ...docFiles, ...pageFiles];
  const secretPatterns = /sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|github_pat_[A-Za-z0-9_]{20,}/;

  for (const file of files) {
    it(`${file.replace(ROOT + "/", "")} contains no real key patterns`, () => {
      const content = readFileSync(file, "utf8");
      assert.ok(!secretPatterns.test(content), `${file} should not contain real key patterns`);
    });
  }
});
