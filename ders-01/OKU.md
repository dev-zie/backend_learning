# Ders 1: Backend temelleri

Koda geçmeden önce bunu oku (yaklaşık 20 dakika). Ezberlemen gerekmiyor. Amaç, kod yazarken "bu satır neden var?" sorusuna cevap verebilmen.

## 1. Backend nedir?

Bir Flutter uygulamasında not listesi gösterdiğini düşün. Notlar telefonda değil, başka bir bilgisayarda duruyor. Uygulaman o bilgisayara "notları ver" der, o da notları gönderir.

- İsteyen taraf **istemci** (client): Flutter uygulaman, tarayıcı.
- Cevap veren taraf **sunucu** (server): bu derste yazacağın program.

```
Flutter uygulaması  ── istek: "notları ver" ──▶  Sunucu
                    ◀── yanıt: [not1, not2] ───
```

Neden telefon her şeyi kendisi yapmıyor? Çünkü veriler birden fazla cihazda ortak olmalı, telefon kaybolunca silinmemeli ve kimin neyi görebileceğini güvenilir bir yer denetlemeli. Telefondaki kod kullanıcının elindedir, sunucudaki kod senin elindedir.

## 2. HTTP: istek ve yanıtın dili

İstemci ile sunucunun anlaşmak için kullandığı kurallara **HTTP** denir.

**İstek** şunlardan oluşur:

| Parça | Anlamı | Örnek |
|-------|--------|-------|
| Metot | Ne yapmak istiyorum? | `GET` (oku), `POST` (gönder/oluştur), `PATCH` (güncelle), `DELETE` (sil) |
| Yol | Hangi şey üzerinde? | `/notes/42` |
| Başlıklar | Ek bilgiler | `Content-Type: application/json` ("JSON gönderiyorum") |
| Gövde | Gönderilen veri (`GET`'te genelde olmaz) | `{ "title": "Süt al" }` |

**Yanıt** ise bir durum kodu, başlıklar ve gövdeden oluşur. Durum kodunun ilk rakamı sonucu özetler:

- `2xx`: başarılı (`200` tamam, `201` oluşturuldu)
- `4xx`: isteyen taraf hata yaptı (`400` hatalı istek, `404` bulunamadı)
- `5xx`: sunucu hata yaptı (`500`)

## 3. JSON: verinin biçimi

Dart nesnesini ağ üzerinden olduğu gibi gönderemezsin, metne çevirmen gerekir. En yaygın biçim **JSON**'dır:

```json
{ "id": 42, "title": "Süt al", "done": false }
```

Flutter'da `jsonDecode` ile okuduğun şey budur. Şimdi onu üreten taraftasın.

## 4. Port ve localhost

- **localhost**: "bu bilgisayarın kendisi". Sunucun şimdilik yalnızca senin Mac'inde çalışır.
- **Port**: bir bilgisayarda aynı anda birçok program ağdan istek bekleyebilir. Port, isteğin hangi programa gideceğini belirleyen numaradır.

`http://localhost:3000/health` şu demek: bu bilgisayarda, 3000 numaralı portu dinleyen programa, `/health` yolunu sor.

## 5. Araçlar ve Flutter karşılıkları

| Burada | Flutter'da | Ne işe yarar |
|--------|------------|--------------|
| TypeScript | Dart | Yazdığın dil |
| Node.js | Dart VM | Kodu çalıştıran program |
| npm | pub | Paketleri indirir |
| `package.json` | `pubspec.yaml` | Projenin adı ve paketleri |
| `node_modules/` | pub önbelleği | İnen paketler (elle dokunma, Git'e girmez) |
| `tsconfig.json` | `analysis_options.yaml`'a benzer | TypeScript ayarları |
| Express | `shelf` paketi | Sunucu yazmayı kolaylaştırır |
| `tsx watch` | hot restart | Kaydedince yeniden başlatır |

## 6. Bu derste gereken TypeScript

```ts
const name = "Remzi";              // Dart: final name = "Remzi";
let count = 0;                     // Dart: var count = 0;

const user = { id: 1, name };      // nesne; { id: 1, name: name } ile aynı

const greet = (n: string) => {     // Dart: String greet(String n) { ... }
  return `Merhaba ${n}`;           // Dart: 'Merhaba $n'  (ters tırnağa dikkat)
};
```

`(n) => { ... }` yazımına **ok fonksiyonu** denir. Bir fonksiyonu başka bir fonksiyona parametre olarak verirken sürekli kullanacağız. Flutter'da `onPressed: () { ... }` yazman gibi.

## 7. Çözülmüş örnek: satır satır bir sunucu

Bunu yazman gerekmiyor, önce sadece oku:

```ts
import express from "express";                 // 1

const app = express();                         // 2

app.get("/hakkinda", (req, res) => {           // 3
  res.json({ app: "Not API", version: 1 });    // 4
});

app.listen(3000, () => {                       // 5
  console.log("Sunucu hazır");
});
```

1. Express paketini dosyaya alır. Dart'taki `import 'package:...'` gibi.
2. Boş bir sunucu uygulaması oluşturur. Henüz hiçbir isteği tanımıyor.
3. Bir kural ekler: "`GET /hakkinda` gelirse şu fonksiyonu çalıştır." Bu kurala **uç nokta** (endpoint) denir. Fonksiyon şimdi değil, istek gelince çalışır.
   - `req` (request): gelen istek. İstemcinin gönderdiği her şey burada.
   - `res` (response): göndereceğin yanıt.
4. Nesneyi JSON'a çevirip gönderir. Durum kodunu söylemediğin için `200` olur.
5. 3000 numaralı portu dinlemeye başlar. Bu satır olmazsa program hiçbir isteği duymaz.

**Bir istek geldiğinde olanlar:**

1. Tarayıcı `GET /hakkinda` gönderir.
2. Express kurallara sırayla bakar, eşleşeni bulur.
3. Fonksiyonun çalışır ve `res.json(...)` yanıtı gönderir.
4. Hiçbir kural eşleşmezse Express kendiliğinden `404` döner.

## 8. Anladın mı?

Cevapları `NOTLAR.md` dosyasına kendi cümlelerinle yaz. Emin değilsen tahmin et, yanlış olması sorun değil.

1. İstemci ve sunucu arasındaki fark nedir?
2. `GET /notes/42` isteğinde metot hangisi, yol hangisi?
3. `res.json(...)` satırını silersen, istek atan taraf ne yaşar?
4. `404` ile `500` arasındaki fark nedir? Hangisinde hata sunucudadır?

## Takılırsan

Bir bölüm oturmadıysa Claude Code'a örneğin şunu yaz: "ders-01/OKU.md 4. bölümü anlamadım, başka bir örnekle anlat."
