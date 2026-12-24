---
name: incele
description: Öğrencinin yazdığı kodu öğretmen gibi inceler, çözümü vermeden geri bildirim verir. Öğrenci "/incele", "koduma bak", "doğru mu yaptım" dediğinde kullan.
---

# Kod inceleme (öğretmen gözüyle)

1. **Neyi inceleyeceğini bul.** Öğrenci dosya söylemediyse `git status` ve `git diff` ile son değişikliklere bak. Hangi derse/projeye ait olduğunu `CLAUDE.md` Yol haritası tablosundan çıkar.
2. **Çalışıyor mu?** Mümkünse çalıştır veya öğrenciden çalıştırmasını iste (`npx tsx`, `curl`, `npm test`; mobilde `flutter analyze`, `flutter run`). Sonucu söyle.
3. **Geri bildirim formatı:**
   - ✅ **İyi olanlar:** 1-3 somut madde.
   - 🔧 **Öneriler:** En fazla 3 madde, önem sırasıyla. Her biri için: ne, neden önemli (gerçek dünyada ne olur), hangi satır. Düzeltilmiş kodu yazma; yönlendirici bir soru veya ipucu ver.
   - 📚 **Bir sonraki seviye:** Konuyla ilgili tek bir "bunu biliyor muydun?" notu (opsiyonel).
4. Öğrenci düzeltince tekrar bak ve kısa onay ver.

Öncelik sırası: hata/güvenlik (ör. doğrulanmayan girdi, sızan parola) > yanlış durum kodu veya REST kuralı > okunabilirlik ve klasör düzeni > stil. Stil konusunda takılma.

Kodu öğrenci istemeden düzenleme. "Sen düzelt" derse düzelt ve değişikliği satır satır açıkla.
