# Belső Iránytű 2.0 – fizetős kiértékelés

Az ár: **490 HUF / egy teszt kiértékelése**, egyszeri PayPal-fizetés. A publikus GitHub Pages felület önmagában nem tud fizetést ellenőrizni: a `worker.mjs` külön kiszolgáló, a `report-engine.mjs` kizárólag ezen fut.

## Elkészült folyamat

1. Négy teszt, tíz helyzetalapú kérdés, kérdésenként egy vagy két kijelölés.
2. A két választás súlyainak átlaga számít, minden kérdés azonos súlyú.
3. A részletes értelmezés, forrásválaszok, figyelmi szempontok és három tanács a szerver eredménye. Nem validált pszichológiai mérés.
4. A 490 HUF értéket a szerver határozza meg. A PayPal számára HUF egész szám: `490`, nem `49000`.
5. A teljes eredmény csak ellenőrzött `COMPLETED` capture után adható ki. A URL `paid=true` jelzője vagy a kliens által küldött státusz semmit nem old fel.
6. A report HTML-ként és szövegként letölthető, a HTML böngészőből PDF-ként nyomtatható. Önálló, internet nélkül is olvasható dokumentum, beágyazott SVG auraképpel.
7. Opcionális e-mailes kézbesítés csak beállított szolgáltatóval. Nincs feliratkozás vagy automatikus marketinglevél.

## Belső kipróbálás

Node 24 alatt, a repo gyökeréből:

```sh
node --test services/belso-iranytu/tests.test.mjs
node services/belso-iranytu/local-preview.mjs
```

A belső bemutató kizárólag `127.0.0.1`-re figyel, nincs valódi fizetés. A publikus Worker soha nem fogad el `?demo` vagy `?paid` feloldást. A `/api/preview` kizárólag kifejezetten engedélyezett loopback néven működik.

## Élesítéshez hiányzó beállítások

- Publikus HTTPS Worker tárhely és D1 adatbázis. A `wrangler.toml` adatbázis-azonosítója szándékosan nincs kitöltve.
- PayPal Business REST alkalmazás sandbox, majd live Client ID és Secret, a fogadó Merchant ID és a webhook ID. A titkok csak a szolgáltatás privát környezeti változóiba kerülhetnek.
- Kereskedő teljes neve, címe, ügyfélszolgálati e-mail-címe; jóváhagyott vásárlási és adatkezelési feltételek; számlázás és panaszkezelés.
- Opcionálisan Resend API-kulcs és hitelesített feladó. E nélkül a letöltés működik, e-mailt nem ígérünk.

A publikus `platform-config.js` fájlban csak a kész API HTTPS originje szerepelhet. PayPal Secret soha. Példa: `window.ATLAS_CONFIG={apiBase:'https://YOUR-WORKER.workers.dev'};`.

## Sorrend

1. Hozz létre D1 adatbázist, írd a valódi ID-t a szolgáltatás hostingbeállításába, majd alkalmazd a `migrations/0001_schema.sql` migrációt.
2. Deployold a Workert a fizetés kikapcsolt állapotában. A titkokat a hosting titokkezelőjében add meg.
3. A PayPal REST appban állíts be webhookot a Worker `/api/paypal/webhook` címére: `PAYMENT.CAPTURE.COMPLETED`, `PAYMENT.CAPTURE.REFUNDED`, `PAYMENT.CAPTURE.REVERSED`, `PAYMENT.CAPTURE.DENIED`.
4. Állítsd be a tényleges kereskedői és jogi oldalakat. A mellékelt publikus tájékoztatók a kikapcsolt állapotot ismertetik, nem végleges ÁSZF-ek.
5. Sandboxban teszteld a sikeres, megszakított, elutasított, ismételt és visszatérített fizetést, valamint az e-mailt, ha használod.
6. Csak sikeres ellenőrzés és a kereskedő jóváhagyása után: `PAYPAL_ENV=live`, `LEGAL_APPROVED=true`, `PAYMENTS_ENABLED=true`. Ehhez nem elég egy PayPal e-mail-cím vagy fizetési link.

## Adatkezelés és működés

- Kitöltéskor a válaszok a lap sessionStorage tárában vannak. Csak jóváhagyott fizetésindításkor kerülnek szerverre.
- A hozzáférési kód 32 véletlen bájt. A szerver csak SHA-256 lenyomatot tárol, minden report-kérésnél ellenőrzi. Nem függ titkos URL-trükktől.
- A PayPal csak a rendelésazonosítót és a termékleírást kapja, a kérdésekre adott válaszokat nem.
- 30 napos törlés ütemezett takarítással; a letöltött fájl a vásárló eszközén marad. A számviteli és PayPal bizonylatok külön megőrzési kötelezettségét a kereskedő kezeli.
- Szerveroldali összeg-, pénznem-, fogadó-, rendelés- és capture-státusz ellenőrzés; idempotens create/capture kérések; PayPal által hitelesített webhookok; visszatérítés után visszavont online hozzáférés.
- Az adatbázis optimistic concurrency ellenőrzést használ. Egy párhuzamos fizetésellenőrzés nem írhatja felül észrevétlenül a visszavonást.
- Nincs analitikai pixel, nincs automatikus közösségi posztolás. A felhasználó maga indítja a megosztást.

## Dokumentáció

- PayPal Orders: https://developer.paypal.com/api/rest/integration/orders-api
- PayPal HUF: https://developer.paypal.com/reference/currency-codes
- PayPal webhook-hitelesítés: https://developer.paypal.com/api/webhooks/v1
- Opcionális e-mail: https://resend.com/docs/api-reference/emails/send-email

## Auraportré – külön +490 Ft / fotó

- A megvásárolt aurateszt után választható, nem automatikus extra. Az alapkiértékeléssel együtt 980 Ft, ha a vásárló ezt is kéri.
- Fotófeltöltés és mobilos kamera-fájlválasztó, helyi normalizálás és 1080×1350 képpontos PNG-kompozíció. Az export nem veszi át a forrásfotó EXIF-adatait.
- Vízjeles előnézet, igazítható képkivágás, portré- vagy teljesalak-keret és kézzel jelölhető saját körvonal. Nem automatikus alakfelismerés és nem auraérzékelés.
- A színkeverék és a rövid szöveg a megvásárolt teszteredményből származik. A fotó képpontjai nem jutnak a szerverre.
- PayPal-visszatéréshez a normalizált kép ideiglenesen a készülék IndexedDB-tárolójába kerül. A 24 óránál régebbi képek a következő alkalmazásmegnyitáskor törlődnek; kézi törlés is van.
- A külön rendelés a fotó SHA-256 lenyomatához és a fizetett alapteszthez kötött. Másik kép, másik alapteszt, hamis kód, lejárat vagy visszatérített rendelés nem ad exportjogot.
- A fotóvásárlás a már meglévő privát assessments táblát használja kind=portrait rekorddal; nem szükséges új adatbázis-migráció. Saját PayPal-rendelés, saját visszatérési URL és külön capture szükséges.
- Új endpointok: /api/portrait/checkout, /api/portrait/capture, /api/portrait/entitlement. A normál report endpoint nem ad ki auraportré-jogosultságot.
- A PNG letöltése és a natív fájlmegosztás fizetett jogosultságot kér. Nincs automatikus közösségi posztolás. Az előnézet képernyőképezését nem állítjuk, hogy technikailag megakadályozzuk.
- Fiktív, kizárólag vízjeles bemutató: portfolio/apps/belso-iranytu/portrait-example.html. Ez nem a látogató személyes kiértékelése, és nem old fel letöltést.
- Az éles fizetés továbbra is kikapcsolt, amíg a PayPal-, hosting- és kereskedői beállítások hiányoznak.
