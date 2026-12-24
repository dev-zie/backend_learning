# Ders 2: Not listesi

Yaklaşık 10 dakika. Bu derste ilk gerçek uç noktamızı yazacağız: `GET /notes`, yani "bana notları ver".

## 1. Ne değişiyor?

Ders 1'de sunucun tek bir cevap veriyordu: bir selam ya da saat. Şimdi **bir liste** verecek:

```json
[
  { "id": "1", "title": "Süt al", "is_done": false },
  { "id": "2", "title": "Ders çalış", "is_done": true }
]
```

`[ ]` liste, `{ }` tek bir not demek. Dart'taki `List` ve `Map` gibi. Flutter uygulaması bu listeyi alıp ekranda gösterecek.

Kalıp aynı kalıyor: istek gelir, `res` ile cevap verirsin.

## 2. Yolu nasıl adlandırırız?

Yolda **neyi** istediğin yazar, **ne yapacağını** ise metot söyler:

| İstek | Anlamı |
|-------|--------|
| `GET /notes` | Notları ver |
| `POST /notes` | Yeni not ekle (Ders 3) |
| `DELETE /notes/1` | 1 numaralı notu sil (Ders 5) |

Bu yüzden yola `/getNotes` yazmayız, "getir" bilgisi zaten `GET`'te var. Bu düzene **REST** denir.

## 3. Bir notun şekli: `type`

Dart'ta bir notun alanlarını `class` ile tanımlarsın. TypeScript'te çoğu zaman `type` yeter:

```ts
type Note = {
  id: string;        // Dart: final String id;
  title: string;     // Dart: final String title;
  is_done: boolean;  // Dart: final bool isDone;
};
```

Bir alanı unutursan ya da adını yanlış yazarsan editörün hemen altını çizer.

## 4. Veri nerede duruyor?

Şimdilik dosyanın içindeki bir listede, yani **bellekte**. Sunucu kapanınca listeye sonradan eklenenler silinir. 7. adımda veritabanına geçince kalıcı olacak.

## 5. Çözülmüş örnek: kitap listesi

Önce sadece oku:

```ts
import express from "express";

const app = express();

type Book = {                                   // 1
  id: string;
  title: string;
};

const books: Book[] = [                         // 2
  { id: "1", title: "Kürk Mantolu Madonna" },
  { id: "2", title: "Tutunamayanlar" },
];

app.get("/books", (req, res) => {               // 3
  res.json(books);                              // 4
});

app.listen(3000, () => {
  console.log("Sunucu hazır");
});
```

1. Bir kitabın hangi alanları olduğunu söyler.
2. Kitap listesini oluşturur. `Book[]`, Dart'taki `List<Book>` demektir.
3. "`GET /books` gelirse şu fonksiyonu çalıştır."
4. Listenin tamamını JSON'a çevirip gönderir.

Ders 1'den tek farkı, `res.json` içine tek nesne yerine bir liste koymamız.

## 6. Anladın mı?

Cevaplarını `NOTLAR.md`'ye kendi cümlelerinle yaz:

1. Tarayıcıda `/books` açılınca ekranda ne görünür?
2. Neden `/getBooks` değil de `/books` yazdık?
3. `Book[]` ne demek?
