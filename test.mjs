import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
});
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const url = "http://localhost:5173";
  await p.goto(url);
  await p.waitForSelector("h1", { timeout: 10000 });
  for (const width of [1440, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await p.waitForTimeout(width === 1440 ? 1100 : 200);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
    await p.screenshot({ path: "/tmp/" + width + ".png" });
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.click("button[aria-label=Menu]");
  await p.click('nav a[href="#projects"]');
  assert(p.url().endsWith("#projects"));
  const submit = () => p.click("form button", { timeout: 3000 });
  await submit();
  assert(await p.locator("form:invalid").count());
  await p.fill("input[name=name]", "Browser Test");
  await p.fill("input[name=email]", "test@example.org");
  await p.fill("textarea", "Test submission");
  await p.route("**/api/contact", (route) => route.fulfill({ status: 503 }));
  await submit();
  await p.getByText(/could not/).waitFor({ timeout: 3000 });
  await p.unroute("**/api/contact");
  await submit();
  await p.getByText(/was saved/).waitFor({ timeout: 3000 });
  for (const data of [
    {},
    { name: " ", email: "a@b.cc", message: "x" },
    { name: "A", email: "invalid", message: "x" },
    { name: "A", email: "a@b.cc", message: "x".repeat(3001) },
  ])
    assert.equal(
      (await p.request.post(url + "/api/contact", { data })).status(),
      400,
    );
  assert.deepEqual(errors, []);
  console.log("Passed");
} finally {
  await browser.close();
}
