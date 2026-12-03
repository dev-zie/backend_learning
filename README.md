# backend_learning

Flutter geçmişinden full-stack + mobil geliştiriciliğe: TypeScript, Node.js, Express, NestJS, PostgreSQL, React ve Flutter ile 16 haftalık öğrenme reposu.

- Yol haritası: https://claude.ai/artifact/HagUV5D6HwLN59FLmh3gmh
- İlerleme tablosu: [CLAUDE.md](CLAUDE.md) içindeki "İlerleme" bölümü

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
| `not-api/` | Ana proje: Not API (Express, sonra NestJS) |
| `web/` | React istemcisi |
| `mobil/` | Flutter istemcisi |
