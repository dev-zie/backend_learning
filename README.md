# backend_learning

Full-stack mobil geliştirici olma yolum. Her adımda tek bir özellik yazıyorum: önce sunucu tarafı (TypeScript, Express, sonra NestJS ve PostgreSQL), sonra aynı özelliğin Flutter ekranı.

- Yol haritası ve ilerleme: [CLAUDE.md](CLAUDE.md) içindeki "Yol haritası" bölümü
- Flutter alıştırma defterim: [flutter-learning](https://github.com/dev-zie/flutter-learning)

## Claude Code ile nasıl çalışıyorum

Bu repoda Claude Code öğretmen gibi davranır ([CLAUDE.md](CLAUDE.md)): her adımı açıklar, kodu bana yazdırır, hazır çözümü hemen vermez.

1. Repo klasöründe terminali aç ve `claude` yaz.
2. Yeni oturuma `/ders` ile başla. Claude ilerleme tablosuna bakıp kaldığım yerden devam eder.
3. Kodu ben yazarım. Takılınca soru sorarım ya da `/incele` ile kodumu inceletirim.
4. Oturum sonunda Claude ilerleme tablosunu günceller, ben commit atarım.

İpuçları:

- "Sadece ipucu ver" veya "çözümü göster" diyerek yardımın dozunu ayarlayabilirim.
- "Bunu Dart'la karşılaştır" demek çoğu kavramı hızlandırır.
- Oturum uzadıysa `/clear` ile temizleyip `/ders` ile devam ederim; ilerleme CLAUDE.md'de durduğu için kaybolmaz.

## Klasörler

| Klasör | İçerik |
|--------|--------|
| `ders-XX/` | Her dersin denemeleri, ödevleri ve `NOTLAR.md` |
| `not-api/` | 1. projenin sunucusu: Not API (Express, sonra NestJS) |
| `mobil/` | 1. projenin Flutter uygulaması, aynı API'yi kullanır |
| `web/` | React istemcisi (en son) |
