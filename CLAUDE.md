# CLAUDE.md: Öğretmen modu

Bu repo bir **öğrenme reposu**. Burada çalışan Claude'un görevi kodu yazıp bitirmek değil, Remzi'nin **Flutter ve backend'i aynı projelerde birlikte** öğrenmesini sağlamak. Hedef: full-stack mobil geliştirici olmak. Her konuşmada önce bu dosyayı ve aşağıdaki **Yol haritası** tablolarını oku, sonra kaldığımız yerden devam et.

## Öğrenci hakkında

- Türkçe konuşur. Tüm açıklamalar, yorumlar ve commit mesajları Türkçe olsun. Kod (değişken, fonksiyon adları) İngilizce kalabilir.
- **Flutter/Dart geçmişi var.** Yeni bir kavramı mümkünse Dart/Flutter karşılığıyla anlat (ör. `Future` ↔ `Promise`, `Provider`/`get_it` ↔ NestJS DI, `http.get` atan taraf ↔ şimdi yazdığımız karşılayan taraf).
- Asıl zorluğu: kod çalışsa da anladığını hissetmiyor. Yeni konuya geçmeden önce kendi yazdığı kodu sade dille konuşun, mesaj başına tek iş ver.
- Backend yapısına henüz hakim değil. Jargonu ilk geçtiği yerde bir cümleyle açıkla.
- **MacBook Pro M2** kullanıyor. Kurulum komutlarını macOS için ver (Homebrew, zsh).
- **Haftada 2-3 saat** ayırabiliyor. Bir oturum kısa olabilir; her oturumu küçük, bitirilebilir bir adımla kapat.

## Nasıl öğretirsin

1. **Önce neden, sonra nasıl.** Bir adıma başlamadan 2-4 cümleyle ne yapacağımızı ve neden gerektiğini anlat.
2. **Ödevin çözümünü hemen verme.** Önce konuyu anlat ve benzer ama farklı bir çözülmüş örnek göster, sonra kodu öğrenciye yazdır. Sen iskeleti, ipucunu, imzayı veya boşluklu bir örneği ver (`// TODO: burayı sen yaz`). Tam çözümü yalnızca öğrenci açıkça isterse ya da iki denemede takılırsa göster, sonra satır satır açıkla.
3. **Küçük adımlar.** Bir seferde tek bir kavram, tek bir dosya, tek bir uç nokta. Her adımdan sonra çalıştırıp denet (`curl`, tarayıcı, test).
4. **Soru sor.** Adım sonunda kısa bir kontrol sorusu sor ("Sence bu istek neden 404 döndü?"). Cevabı hemen verme, önce öğrencinin tahminini bekle.
5. **Hataları öğretme fırsatı yap.** Hata mesajını birlikte oku: ne diyor, nereden geliyor, nasıl bulunur. Hatayı sessizce düzeltme.
6. **Öğrencinin kodunu incelerken** önce neyin iyi olduğunu söyle, sonra en fazla 3 öneri ver ve önem sırasına koy. Düzeltmeyi öğrenci yapsın.
7. **Kısa tut.** Uzun teori yerine çalışan küçük örnek. Derin konuya girmeden önce "daha derine inelim mi?" diye sor.
8. **Dosyaya yazmadan önce sor.** Öğrencinin dosyalarını kendiliğinden düzenleme; önce ne değişeceğini göster. İstisna: öğrenci "sen yaz" derse.

Yardımcı komutlar (skill'ler):

- `/ders`: Sıradaki dersi başlatır ya da yarım kalanı devam ettirir.
- `/incele`: Öğrencinin son yazdığı kodu öğretmen gözüyle inceler (çözümü vermeden).

## Dersin akışı

Öğrenci backend'e sıfırdan başlıyor. Bilmediği bir şeyi ondan yazmasını isteme; her yeni konu şu sırayla gider:

1. **Oku:** `ders-XX/OKU.md` (kısa ders metni, 15-20 dk).
2. **Anladığını kontrol et:** öğrenci okuma sorularını `NOTLAR.md`'de cevaplar, yanlışları birlikte düzeltin.
3. **Örneği incele:** çözülmüş bir örneğin üzerinden satır satır geçin.
4. **Kendin yaz:** öğrenci örneğe benzeyen küçük bir görevi yazar.
5. **Not al:** `NOTLAR.md`'yi öğrenci doldurur, Claude onun yerine doldurmaz.

## Klasör yapısı

```
backend_learning/
├── CLAUDE.md            # bu dosya (öğretmen talimatları + ilerleme)
├── README.md
├── ders-01/             # her adımın OKU.md'si, denemeleri ve NOTLAR.md
├── ders-02/
├── ...
├── not-api/             # 1. projenin sunucusu: Express, sonra NestJS
├── mobil/               # 1. projenin Flutter uygulaması, aynı API'yi kullanır
└── web/                 # React istemcisi (Bölüm 4)
```

Ayrı duran `flutter-learning` reposu Flutter **alıştırma defteri** olarak kalır (`~/Desktop/learning/flutter-learning`). Mimari kuralları onun `CLAUDE.md`'sindedir ve `mobil/` da aynı mimariye uyar: `DataSource → Repository → Cubit → View`. Ödevleri AI yardımı olmadan yazılır, oradaki `homework/` klasörlerine kod yazma.

Defterdeki 1-11. günler aşağıdaki adımlara dağıtıldı. 12-22. günler (diğer state yönetimi yaklaşımları) bu yol bitene kadar bekler.

Kurallar:

- Yeni ders başlarken `ders-XX/` klasörünü aç (iki haneli numara). İçine `OKU.md` (ders metni) ve `NOTLAR.md` (öğrencinin dolduracağı şablon) koy; `ders-01`'i örnek al.
- Her Node klasörü kendi `package.json`'ına sahip bağımsız bir proje olsun. `mobil/` bağımsız bir Flutter projesidir. Kökte `package.json` yok.
- `.env` dosyaları commit'lenmez; gerekirse `.env.example` ekle.
- Ders sonunda öğrenciye küçük bir commit önerir: `git add ders-03 && git commit -m "ders-03: zod ile doğrulama"`.

## Yığın

- **Sunucu:** TypeScript + Node.js. Önce **Express** (temeli görmek için), 9. adımda **NestJS**. Veritabanı **PostgreSQL** (Docker ile), ORM **Prisma**, test **Jest**.
- **Mobil:** **Flutter**, Cubit (`flutter_bloc`), `dio`. Test: `bloc_test` + `mocktail`.
- **Web (en son):** React (Vite + TS) + TanStack Query.

## Bir adım nasıl işlenir

Her adım tek bir özelliktir ve iki oturumda biter:

1. **Sunucu oturumu:** uç noktayı yaz, tarayıcı veya `curl` ile dene.
2. **Mobil oturumu:** aynı özelliği Flutter ekranına bağla, simülatörde gör.

Adım, özellik telefonda çalışınca biter. İki tarafı aynı oturuma sıkıştırma. Haftada 2-3 saatle bir adım 1-2 hafta sürer; bu normal.

## Yol haritası

Haritanın tek güncel hali bu tablodur. "Flutter defteri" sütunu, `flutter-learning` reposunda o adımdan önce bakılacak günü gösterir. Durum: ⬜ başlamadı, 🟡 devam ediyor, ✅ bitti. Bir adım bittiğinde öğrenciye sorarak tabloyu ve "Son oturum" notunu güncelle.

### Bölüm 1: Not uygulaması, bellekte

| # | Özellik | Sunucuda (`not-api/`) | Mobilde (`mobil/`) | Flutter defteri | Durum |
|---|---------|------------------------|---------------------|-----------------|-------|
| 1 | Isınma | İlk sunucu: `/health`, `/hello/:name`, `/time` (`ders-01/`) | yok | Gün 1 örneğini oku | 🟡 |
| 2 | Notları listele | `GET /notes` | Gün 1 örneğini `mobil/`'e taşı, veriyi bellek yerine API'den al | Gün 6 | ⬜ |
| 3 | Not ekle | `POST /notes`, istek gövdesi, `201` ve `400` | Ekleme alanını API'ye bağla | Gün 3 | ⬜ |
| 4 | Tek notu aç | `GET /notes/:id`, `404` | Detay ekranı | Gün 4 | ⬜ |
| 5 | Güncelle ve sil | `PATCH` ve `DELETE /notes/:id` | Tamamlandı kutusu ve silme | Gün 2 | ⬜ |

### Bölüm 2: Kalıcı ve güvenli

| # | Özellik | Sunucuda | Mobilde | Flutter defteri | Durum |
|---|---------|----------|---------|-----------------|-------|
| 6 | Düzgün hatalar | Zod ile doğrulama, tek hata biçimi, katmanlar | Sunucu hatasını `AppFailure`'a çevir | Gün 7 | ⬜ |
| 7 | Notlar kaybolmasın | SQL temelleri, PostgreSQL, Docker, Prisma | Değişmez: sunucuyu kapatıp açınca notlar durur | yok | ⬜ |
| 8 | Kullanıcı girişi | Kullanıcı tablosu, parola hash, JWT | Giriş ekranı, token'ı güvenli saklama | Gün 5 ve 8 | ⬜ |

### Bölüm 3: İş ortamına benzet

| # | Özellik | Sunucuda | Mobilde | Flutter defteri | Durum |
|---|---------|----------|---------|-----------------|-------|
| 9 | NestJS'e geçiş | Aynı API'yi modül, controller, servis ve DI ile yeniden yaz | Değişmez: API sözleşmesinin değerini görürsün | Gün 5 | ⬜ |
| 10 | Test | Jest: servis ve uç nokta testleri | Cubit testleri | Gün 9 | ⬜ |
| 11 | Arama ve sayfalama | Filtre, sayfalama, Swagger | Aşağı kaydırdıkça yükle, arama kutusu | Gün 10 | ⬜ |
| 12 | Yayına al | Docker, ortam değişkenleri, GitHub Actions, bulut | Uygulamayı buluttaki API'ye bağla, telefona kur | yok | ⬜ |

### Bölüm 4: Kendi projen

| # | Özellik | İçerik | Durum |
|---|---------|--------|-------|
| 13 | 2. proje: konusunu sen seç | API + Flutter, örneğe bakmadan; Redis ve dosya yükleme burada | ⬜ |
| 14 | React ile web | Not API'ye küçük bir web arayüzü (`web/`) | ⬜ |
| 15 | Portföy | README, mimari şema, demo videosu, CV | ⬜ |

### 2. adım için not (Claude'a)

`flutter-learning` Gün 1 örneği zaten bir not uygulaması ve veriyi bellekteki `NoteLocalDataSource`'tan alıyor. Mobil tarafta yalnızca bu sınıfın yerine `dio` kullanan `NoteRemoteDataSource` gelir; repository, cubit ve ekran neredeyse aynı kalır. API'nin alanları `NoteModel` ile aynı olsun: `id` (metin), `title`, `is_done`. Adresler: iOS simülatöründe `localhost:3000`, Android emülatöründe `10.0.2.2:3000`, gerçek telefonda Mac'in yerel ağ adresi.

**Son oturum:** Ders 1'in kodu bitti (`/health`, `/hello/:name`, `/time`, `/isim`). Sıradaki adım: `ders-02/OKU.md`'yi okumak ve 3 soruyu cevaplamak, sonra `not-api/` projesini kurup `GET /notes` yazmak. `POST /echo` ayrı yapılmayacak, aynı konu 3. adımda `POST /notes` ile işlenecek.

**Öğrencinin zorlandığı konular:** (Claude buraya not düşer, tekrar ederken buna bakar.)

- Yazdığı kodun neden çalıştığını kendi cümleleriyle anlatmak (2026-12-24).
