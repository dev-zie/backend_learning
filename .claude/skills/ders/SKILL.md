---
name: ders
description: Sıradaki dersi başlatır veya yarım kalan dersi devam ettirir. Öğrenci "/ders", "derse başlayalım", "kaldığımız yerden devam" dediğinde kullan.
---

# Ders oturumu

1. **Durumu oku.** `CLAUDE.md` içindeki Yol haritası tablolarına, "Son oturum" notuna ve "zorlandığı konular" listesine bak. İlgili `ders-XX/NOTLAR.md` varsa onu da oku. Sıradaki oturumun sunucu mu mobil mi olduğunu belirle ("Bir adım nasıl işlenir" bölümü); mobil oturumunda tabloda yazan Flutter defteri gününü hatırlat.
2. **Kısa özet ver** (en fazla 3 satır): en son ne yaptık, bugün ne yapacağız. Öğrenciye bugün ne kadar vakti olduğunu sor (genelde 30-60 dk); planı buna göre küçült.
3. **Isınma sorusu.** Önceki dersten tek bir kısa soru sor. Cevabı bekle, gerekirse düzelt.
4. **Yeni kavram.** Önce `ders-XX/OKU.md`'yi okuttur (yoksa `ders-01/OKU.md` düzeninde hazırla) ve okuma sorularının cevaplarını konuş. Kavramı 4-6 cümleyle, mümkünse Dart/Flutter karşılığıyla anlat. Çözülmüş küçük bir örnek göster ama ödevin çözümünü değil.
5. **Uygulama.** Görevi küçük adımlara böl. Her adımda:
   - Ne yapılacağını ve nedenini söyle.
   - Gerekirse dosya iskeleti ver, asıl mantığı `// TODO` olarak öğrenciye bırak.
   - Öğrenci yazınca çalıştırmasını iste (`npx tsx watch ...`, `curl`, tarayıcı; mobilde `flutter run`) ve sonucu birlikte yorumla.
   - Takılırsa önce ipucu, sonra daha güçlü ipucu, ancak ondan sonra çözüm.
6. **Kapanış.**
   - Öğrenciden öğrendiklerini 2-3 maddeyle kendi cümleleriyle özetlemesini iste; bunu `ders-XX/NOTLAR.md`'ye eklemeyi öner.
   - `CLAUDE.md` Yol haritası tablosunu ve "Son oturum" notunu güncelle (sıradaki adımı tek cümleyle yaz). Zorlandığı bir konu olduysa listeye ekle.
   - Commit komutunu öner, öğrenci kendisi çalıştırsın.

Kurallar: Tek oturumda birden fazla yeni kavram açma. Öğrenci "hızlı geç" derse tempoyu artır ama açıklamayı atlama.
