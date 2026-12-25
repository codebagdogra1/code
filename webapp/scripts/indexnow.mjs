// Tells Bing (and through it Copilot), Yandex, Naver and Seznam that pages have
// changed, using the IndexNow protocol. Google does not use it: for Google, use
// "Request indexing" in Search Console.
//
//   npm run indexnow             list the URLs that would be sent
//   npm run indexnow -- --send   send them (run after the deploy is live)
//
// The key is public by design: the file /6908b6dd218ea896034b1ff87b3afa9c.txt proves
// that whoever sends the list also controls the site.

const KEY = "6908b6dd218ea896034b1ff87b3afa9c";
const SITE = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://codebagdogra.netlify.app").origin;

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap.xml returned ${sitemap.status}`);
const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) throw new Error("sitemap.xml lists no URLs");

if (!process.argv.includes("--send")) {
  console.log(urls.join("\n"));
  console.log(`\n${urls.length} URLs. Nothing sent. Add "-- --send" once the deploy is live.`);
  process.exit(0);
}

const keyFile = await fetch(`${SITE}/${KEY}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw new Error("The key file is not live yet. Deploy first.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow answered ${res.status} for ${urls.length} URLs.`);
if (!res.ok) process.exit(1);
