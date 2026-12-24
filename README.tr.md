<p align="center">
  <img src="./logo.png" alt="AyhanAI" width="278">
</p>

<h1 align="center">AyhanAI · Türkçe sohbet demosu</h1>
<p align="center">Bir duyuru yaz, İstanbul’da bir gün planla ya da küçük bir Python örneği gör.</p>
<p align="center">
  <a href="./README.md">English</a> ·
  <a href="#hemen-dene">Hemen dene</a> ·
  <a href="./demo.ts">Örnek yanıtlar</a> ·
  <a href="https://github.com/ayhankose/ayhanai/issues">Geri bildirim</a> ·
  <a href="https://discord.gg/rq4Sc4jX6Q">Discord</a> ·
  <a href="./LICENSE">Apache 2.0</a>
</p>

AyhanAI, Türkçe sohbet ve kodlama için geliştirilen bir asistan. Burada web demosunda kullandığımız örnek yanıtları bilgisayarında deneyebilirsin. **Demo çevrimdışı çalışır.** Hesap açman, API anahtarı girmen veya paket kurman gerekmez.

## Hemen dene

Node.js 24 veya üzeri ve Git ile terminalde çalıştır.

```sh
git clone https://github.com/ayhankose/ayhanai.git
cd ayhanai
node cli.mjs --tr
```

Önce `2` yaz, ardından `Kısalt` de. İstanbul rotasını tek paragrafta göreceksin.

| Girdi | Sonuç |
| --- | --- |
| `1` | Kahve dükkânı için açılış duyurusu |
| `2` | Karaköy’den Moda’ya bir günlük rota |
| `3` | Python ile geri sayım örneği |
| `Kısalt` | Son duyurunun veya rotanın özeti |
| `/yeni` | Önceki yanıtı unut ve menüyü göster |
| `/çık` | Oturumu kapat |

## Nasıl çalışıyor?

[`demo.ts`](./demo.ts) Türkçe anahtar kelimelere göre hazır bir yanıt seçer. [`cli.mjs`](./cli.mjs) takip mesajları için yalnızca son yanıtı bellekte tutar. Program mesajları ağa göndermez, diske kaydetmez ve gösterilen kodu çalıştırmaz.

AyhanAI Chat için hedefimiz GPT-OSS 120B ile ücretsiz ve mesaj kotasız sohbet. AyhanAI Code için Windows’ta çalışan bir kodlama ajanı planlıyoruz. Bu depo yalnızca örnek sohbeti içerir. Canlı model erişimi ve masaüstü ajanı henüz kullanıma açılmadı.

## Katkıda bulun

Yeni bir Türkçe örnek eklerken [testlere](./demo.test.mjs) örnek bir mesaj ve beklenen sonuç için bir kontrol ekle. Bu komutla tüm testleri çalıştırabilirsin.

```sh
node --test demo.test.mjs
```

Hata bildirirken Node.js sürümünü, yeniden üretme adımlarını ve beklediğin sonucu yaz. GitHub bildirimleri herkese açıktır. Kişisel veri, özel yazışma veya erişim anahtarı paylaşma.

## Lisans

Copyright 2026 ayhankose

Bu depodaki yazılım ve belgeler [Apache License 2.0](./LICENSE) kapsamında yayımlanır. AyhanAI logosu (`logo.png`) lisans kapsamı dışındadır. AyhanAI markası için ayrıca kullanım izni verilmez.
