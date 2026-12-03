import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { navItems } from "../src/content/navigation";

const routes = [...navItems.map((n) => n.href), "/design-system"];

async function seriousViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  return results.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    );
}

test("home page renders", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Djuan Ellis" }),
  ).toBeVisible();
});

test("health endpoint returns ok", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.ok()).toBeTruthy();
  expect(await res.json()).toEqual({ status: "ok" });
});

for (const scheme of ["light", "dark"] as const) {
  test.describe(`${scheme} theme`, () => {
    test.use({ colorScheme: scheme });

    for (const route of routes) {
      test(`${route} has no serious accessibility violations`, async ({
        page,
      }) => {
        await page.goto(route);
        const isDark = await page
          .locator("html")
          .evaluate((el) => el.classList.contains("dark"));
        expect(isDark).toBe(scheme === "dark");
        expect(await seriousViolations(page)).toEqual([]);
      });
    }
  });
}

test.describe("content pages", () => {
  test("profile photo shows on home and contact with alt text", async ({
    page,
  }) => {
    for (const route of ["/", "/contact"]) {
      await page.goto(route);
      const img = page.getByRole("img", { name: "Portrait of Djuan Ellis" });
      await expect(img).toBeVisible();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
  });

  test("experience page labels every item as prior industry experience", async ({
    page,
  }) => {
    await page.goto("/professional-experience");
    await expect(page.getByText("1,000+").first()).toBeVisible();
    await expect(page.getByText("20,000+").first()).toBeVisible();
    const cards = page.locator("article");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i)).toContainText("Prior industry experience");
    }
  });

  test("skills page has the six groups", async ({ page }) => {
    await page.goto("/skills");
    for (const name of [
      "Quality Engineering and Test Practices",
      "Automation",
      "API Testing",
      "CI/CD",
      "Programming Languages",
      "AI-Assisted Engineering",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("projects are labeled as portfolio projects with a status", async ({
    page,
  }) => {
    await page.goto("/projects");
    const cards = page.locator("article");
    await expect(cards).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await expect(cards.nth(i)).toContainText("Portfolio project");
      await expect(cards.nth(i)).toContainText(
        /Status: (Built|In progress|Planned)/,
      );
    }
  });

  test("resume page offers the PDF download", async ({ page, request }) => {
    await page.goto("/resume");
    const download = page.getByRole("link", { name: /Download resume/ });
    await expect(download).toHaveAttribute("href", "/resume.pdf");
    const res = await request.get("/resume.pdf");
    expect(res.ok()).toBeTruthy();
  });

  test("contact page lists email, LinkedIn, GitHub and city only", async ({
    page,
  }) => {
    await page.goto("/contact");
    await expect(
      page.getByRole("link", { name: /Djuan.Ellis@gmail.com/ }),
    ).toHaveAttribute("href", "mailto:Djuan.Ellis@gmail.com");
    await expect(
      page.getByRole("link", { name: /linkedin.com\/in\/djuan-ellis/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /github.com\/Tremont/ }),
    ).toBeVisible();
    await expect(page.getByText("Louisville, KY")).toBeVisible();
    await expect(page.locator("a[href^='tel:']")).toHaveCount(0);
  });
});

test.describe("theme switching", () => {
  test.use({ colorScheme: "light" });

  test("explicit choice overrides system and persists", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole("button", { name: "Dark theme" }).click();
    await expect(html).toHaveClass(/dark/);
    await expect(
      page.getByRole("button", { name: "Dark theme" }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await expect(html).toHaveClass(/dark/);
    await page.getByRole("button", { name: "System theme" }).click();
    await expect(html).not.toHaveClass(/dark/);
  });

  test("system theme follows OS preference changes", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test.describe("desktop navigation", () => {
  test.use({ viewport: { width: 1400, height: 900 } });

  test("lists all items and marks the current page", async ({ page }) => {
    await page.goto("/skills");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const item of navItems) {
      await expect(nav.getByRole("link", { name: item.label })).toBeVisible();
    }
    await expect(nav.getByRole("link", { name: "Skills" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(nav.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("skip link is first tab stop and moves focus to main", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to main content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
  });

  test("header stays visible after scrolling", async ({ page }) => {
    await page.goto("/design-system");
    await page.mouse.wheel(0, 1500);
    await expect(page.getByRole("banner").first()).toBeInViewport();
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("opens, focuses first link, and closes with Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await expect(
      page.getByRole("navigation", { name: "Primary" }),
    ).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const mobile = page.getByRole("navigation", { name: "Mobile" });
    await expect(mobile.getByRole("link", { name: "Home" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(mobile).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test("navigates and closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Contact" })
      .click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});

test.describe("AI Engineering and Automation Showcase", () => {
  test("AI Engineering labels industry and portfolio content", async ({
    page,
  }) => {
    await page.goto("/ai-engineering");
    await expect(
      page.getByRole("heading", { level: 1, name: "AI Engineering" }),
    ).toBeVisible();
    await expect(
      page.getByText("Prior industry experience").first(),
    ).toBeVisible();
    await expect(page.getByText("GitHub Copilot").first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Using AI responsibly" }),
    ).toBeVisible();
    const planned = page.getByRole("article").filter({
      hasText: "AI-Assisted Test Creation Workflow",
    });
    await expect(planned).toContainText("Portfolio project");
    await expect(planned).toContainText("Status: Planned");
  });

  test("Automation Showcase links to the real repository", async ({ page }) => {
    await page.goto("/automation-showcase");
    await expect(
      page.getByRole("heading", { level: 1, name: "Automation Showcase" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /View automation-showcase on GitHub/ }),
    ).toHaveAttribute("href", "https://github.com/Tremont/automation-showcase");
    const cards = page.getByRole("article");
    await expect(cards).toHaveCount(4);
    for (const card of await cards.all()) {
      await expect(card).toContainText("Portfolio project");
      await expect(card).toContainText(/Status: (Built|In progress|Planned)/);
    }
    await expect(
      page.getByRole("heading", { name: "Honest limitations" }),
    ).toBeVisible();
  });
});
