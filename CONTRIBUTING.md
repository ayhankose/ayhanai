# Contributing to AyhanAI

[Türkçe](#türkçe) · [Security reports](./SECURITY.md)

We welcome small improvements to the offline demo. Good first changes include a more natural reply, a missing Turkish spelling, a clearer error message or a test for a follow-up question.

1. Fork the repository, clone your fork and create a branch.
2. Run `node cli.mjs` and `node cli.mjs --tr` with Node.js 24 or newer.
3. Edit the relevant example in [demo-en.ts](./demo-en.ts) or [demo.ts](./demo.ts). For a new numbered option, keep its key and order consistent across both files.
4. Add a test to [demo.test.mjs](./demo.test.mjs). Include the starting input, follow-up and one detail that must survive the edit.
5. Run `node --test demo.test.mjs`. Open a pull request with a brief before-and-after example using fictional data.

Keep the CLI offline and free of dependencies. Send [security reports privately](./SECURITY.md). Issues and pull requests are public, so omit any credentials, personal conversations and system logs.

## Türkçe

Çevrimdışı demo için küçük değişikliklerle başlayabilirsin. Daha doğal bir yanıt, farklı bir Türkçe yazım veya bir takip sorusu için test ekleyebilirsin.

1. Depoyu kendi hesabına çatalla, bilgisayarına indir ve bir dal aç.
2. Node.js 24 veya üzeriyle `node cli.mjs --tr` ve `node cli.mjs` komutlarını dene.
3. İlgili örneği [demo.ts](./demo.ts) veya [demo-en.ts](./demo-en.ts) içinde düzenle. Numaralı seçenek ekliyorsan iki dilde de aynı anahtarı ve sırayı kullan.
4. [demo.test.mjs](./demo.test.mjs) içine bir test ekle. İlk mesajı, takip sorusunu ve yanıtın koruması gereken bir ayrıntıyı kontrol et.
5. `node --test demo.test.mjs` çalıştır. Değişikliği gönderirken kurgu verilerle önceki ve yeni davranışı göster.

Terminal demosu ek paket istemeden çevrimdışı çalışmalı. Güvenlik bildirimlerini [özel kanaldan gönder](./SECURITY.md). Herkese açık bildirimlere gizli anahtar, kişisel yazışma veya sistem kaydı ekleme.
