import { detectArea, detectService, isBuyerIntent } from "./index.ts";

Deno.test("rejects Waru Sidoarjo even though Waru also exists in Bogor gazetteer", () => {
  const area = detectArea("Aku butuh jasa bersih-bersih rumah buat Sabtu besok, area Waru Sidoarjo.");
  if (area !== null) throw new Error("Out-of-area Sidoarjo post was incorrectly accepted: " + JSON.stringify(area));
});

Deno.test("accepts a clearly stated Jabodetabek locality", () => {
  const area = detectArea("Saya mencari jasa home cleaning di Parung, Bogor.");
  if (!area || area.area !== "Bogor") throw new Error("Valid Bogor location was rejected: " + JSON.stringify(area));
});

Deno.test("rejects explicit refusal of promotional replies", () => {
  const text = "Bukan yg promooin jasa sendiri!! Tolong rekomendasi pengalaman pribadi saja.";
  if (isBuyerIntent(text, "pertukangan")) throw new Error("Explicit no-promotion request was accepted.");
});

Deno.test("rejects provider posts with multi-line self-promotion", () => {
  const text = `Job hari ini bukan cleaning tapi menemani salah satu Cust yang pernah panggil aku.
Yang lagi cari jasa bersih-bersih beberes rumah apart kosan, Mbaksyh ready to help.
Bekasi utara menjangkau Tambun Cibitung Jakarta.`;
  const category = detectService(text);
  if (!category || isBuyerIntent(text, category)) throw new Error("Provider post was not rejected.");
});

Deno.test("rejects cleaning-service recruitment posts", () => {
  const text = "Urgent mencari posisi Cleaning Service Daily Worker, fee 120rb perhari, walk in interview.";
  const category = detectService(text);
  if (!category || isBuyerIntent(text, category)) throw new Error("Recruitment post was not rejected.");
});

Deno.test("keeps genuine direct home-cleaning requests eligible", () => {
  const text = "Saya mencari jasa deep cleaning rumah area Pamulang, Tangerang Selatan.";
  const category = detectService(text);
  if (!category || !isBuyerIntent(text, category)) throw new Error("Genuine direct buyer request was rejected.");
});
