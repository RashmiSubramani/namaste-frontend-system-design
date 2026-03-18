const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 100,
    args: ["--window-size=1920,1080"],
  });
  const page = await browser.newPage(); // opens a new tab in browser

  await page.goto("https://namastedev.com/");
  console.log("Page loded");
  await page.setViewport({ width: 1620, height: 1080 }); // set viewport size

  const coursesPageLink = "div > div.flex-none > ul > li:nth-child(2) > a";
  await page.waitForSelector(coursesPageLink);
  await page.click(coursesPageLink);
  console.log("Courses Page Loaded");

  const enrollButton = ".bg-success-btn";
  await page.waitForSelector(enrollButton);
  await page.click(enrollButton);
  console.log("Namaste FSD page loaded");

  await browser.close();
})();

// HomeWork:
// Automate whole user journey
// Run this sript everyday at 08:00 AM - CRON job
// Collect all the logs and erorrs send it to email - Amazon SES
