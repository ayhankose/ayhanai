<p align="center">
  <a href="./README.md">English</a> ·
  <a href="#kurulum">Kurulum</a> ·
  <a href="#yol-haritasi">Yol haritası</a> ·
  <a href="https://discord.gg/rq4Sc4jX6Q">Discord</a> ·
  <a href="https://github.com/ayhankose/ayhanai/issues">Geri bildirim</a>
</p>

![AyhanAI web önizlemesi, yeşil TV maskotu ve üç sohbet örneği](./preview/home-tr.png)

# AyhanAI

AyhanAI ile **Türkçe veya İngilizce** metin yazabilir, bir gezi planlayabilir ya da kod örneklerini inceleyebilirsin. Bir duyuru taslağıyla başla, ardından daha kısa bir sürümünü iste.

**Terminal demosunu hemen deneyebilirsin.** Açık kaynak sürüm Node.js 24 ve üzerinde çevrimdışı çalışır. Hesap açman, API anahtarı girmen veya ek paket kurman gerekmez. Web önizlemesindeki misafir moduyla aynı hazır yanıtları kullanır.

## Kurulum

```sh
git clone https://github.com/ayhankose/ayhanai.git
cd ayhanai
node cli.mjs --tr
```

İngilizce için `node cli.mjs` çalıştır. Git kullanmıyorsan [kaynak kodunu indir](https://github.com/ayhankose/ayhanai/archive/refs/heads/main.zip), arşivi aç ve klasörün içinde aynı Node komutunu çalıştır.

| Önce seç | Sonra yaz | Sonuç |
| --- | --- | --- |
| `1` · Metin yaz | `Kısalt` | Kahve dükkânının açılışı için birkaç satırlık duyuru |
| `2` · Gezi planla | `Özetle` | Karaköy’den Moda’ya bir günlük İstanbul rotası |
| `3` · Kod yaz | `JavaScript ile göster` | Önce Python, ardından JavaScript ile geri sayım |

Önceki yanıtı unutmak için `/yeni`, oturumu kapatmak için `/çık` yaz. Demo kodu ekranda gösterir ve çalıştırmayı sana bırakır.

<details>
<summary><strong>Web önizlemesinde örnek sohbeti gör</strong></summary>

![AyhanAI Chat bir kafe açılış duyurusunu kısaltıyor](./preview/chat-tr.png)

</details>

<a name="yol-haritasi"></a>
## Yol haritası

| Ürün | Güncel durum |
| --- | --- |
| **AyhanAI CLI** | Bu depodan kullanabilirsin. İki dildeki örnekler, yanıt seçimi ve testler açık kaynak. |
| **AyhanAI Chat** | Web önizlemesinde Google ile giriş yaparak profilini, dilini ve temayı ayarlayabilirsin. Kayıtlı sohbetlerini farklı cihazlarda arayabilir, yeniden adlandırabilir veya silebilirsin. Misafir sohbetleri açık sekmede kalır. Canlı erişimi olan üyeler model seçebilir, görsel ekleyebilir, bir klasördeki kod dosyalarını göndermeden önce inceleyebilir ve kaynak bağlantılarıyla web’de arama yapabilir. |
| **AyhanAI Code** | Windows için planladığımız ajan proje dosyalarını inceleyecek, değişiklik önerecek ve onayınla test çalıştıracak. |

Hedefimiz GPT-OSS 120B ile günlük mesaj kotası olmadan ücretsiz sohbet sunmak. Çevrimdışı terminal demosu hazır yanıtlar kullanır ve kullanım sayacı içermez. Terminal demosu canlı modele bağlanmaz.

## Hangi veriler cihazında kalır?

Terminal demosu takip soruların için yalnızca son yanıtı bellekte tutar. Sohbetleri diske yazmaz veya mesajları ağ üzerinden göndermez. Terminal uygulaman eski ekran çıktılarını saklayabilir.

Depoda [terminal arayüzü](./cli.mjs), [Türkçe](./demo.ts) ve [İngilizce](./demo-en.ts) örnekler, [testler](./demo.test.mjs) ve belgeler bulunur. Web uygulaması, hesap hizmetleri ve model bağlantıları ayrı geliştirilir.

## Katkıda bulun

- Yol haritasını Türkçe veya İngilizce konuşmak için [Discord’a katıl](https://discord.gg/rq4Sc4jX6Q).
- [Örnek öner veya hata bildir](https://github.com/ayhankose/ayhanai/issues/new/choose). Güvenlik konularını [özel olarak ilet](./SECURITY.md).
- [Katkı rehberini oku](./CONTRIBUTING.md) ve değişikliklerini göndermeden önce `node --test demo.test.mjs` komutunu çalıştır.

## Lisans

Copyright 2026 ayhankose. Kod ve belgeler [Apache 2.0](./LICENSE) lisansıyla yayımlanır. AyhanAI logosu, maskotu ve ürün görselleri kapsam dışındadır. Marka kullanım hakkı verilmez.
