export const examples = [
  { key: "write", label: "Metin yaz", prompt: "Yeni kahve dükkânım için açılış duyurusu yaz." },
  { key: "plan", label: "Gezi planla", prompt: "İstanbul’da bir günlük gezi planı hazırla." },
  { key: "code", label: "Kod yaz", prompt: "Python ile basit bir geri sayım sayacı yaz." },
] as const

const coffee = `İlk kahveye bekleriz! ☕

Mahalleye yeni bir kahve kokusu geldi. Cumartesi sabahı saat 10.00’da kapılarımızı ilk kez açıyoruz. Taze çekilmiş çekirdekler, fırından yeni çıkmış kurabiyeler ve pencere kenarında bir masa seni bekliyor.

İlk gün kahvenin yanında kurabiye bizden. Bir arkadaşını da al, tanışalım!`

const trip = `İstanbul’u yürüyerek ve vapurla keşfetmek için Karaköy’den başlayıp Kadıköy’de biten bir rota hazırladım.

09.00  ·  Karaköy
Kahvaltıdan sonra Kamondo Merdivenleri’ni çıkıp Galata Kulesi’nin çevresindeki sokakları gez.

12.30  ·  Eminönü
Galata Köprüsü’nden yürüyerek geç. Mısır Çarşısı’na uğra ve öğle yemeği için bir esnaf lokantası seç.

15.00  ·  Kadıköy
Vapurda açık havada bir yer bul. Karşıya geçince çarşıyı gez ve bir kahve molası ver.

18.00  ·  Moda
Günü sahilde kısa bir yürüyüşle kapat. Gün batımı için kıyıdaki kayalıklar güzel bir durak.`

const countdown = `Python ile 10 saniyeden geriye sayan küçük bir örnek hazırladım. Ek bir paket kurmana gerek yok.

\`\`\`python
import time

for saniye in range(10, 0, -1):
    print(saniye)
    time.sleep(1)

print("Süre doldu!")
\`\`\`

Sayaç her saniyede bir sayı gösterir. Yarım dakika için 10 yerine 30 yazabilirsin.`

const intro = "Merhaba! Ben AyhanAI’ın sohbet demosuyum. Birlikte bir kahve dükkânı için duyuru yazabilir, İstanbul gezisi planlayabilir veya Python ile bir sayaç hazırlayabiliriz. Hangisini deneyelim?"

/** Deliberately local examples. No network requests or code execution. */
export function demoReply(prompt: string, previous?: string) {
  const text = prompt.toLocaleLowerCase("tr-TR").replaceAll("ı", "i")
  if (/kisalt|daha kisa|özetle/.test(text) && previous) {
    if (previous.includes("Karaköy")) return "Sabah Karaköy ve Galata’yı gez. Öğlen Eminönü’ne yürü, ardından Kadıköy vapuruna bin. Akşamı Moda sahilinde bitir."
    if (previous.includes("kahve")) return "Cumartesi saat 10.00’da açılıyoruz! İlk gün kahvenin yanında kurabiye bizden. Gel, tanışalım. ☕"
  }
  if (/javascript|typescript/.test(text)) return `JavaScript ile basit bir geri sayım örneği hazırladım.

\`\`\`js
let saniye = 10
const sayac = setInterval(() => {
  console.log(saniye--)
  if (saniye === 0) clearInterval(sayac)
}, 1000)
\`\`\`

Bu sayaç her saniye bir sayı yazdırır ve 1’i gösterdikten sonra durur.`
  if (/python|kod|sayim|sayaç|sayac/.test(text)) return countdown
  if (/istanbul|gezi|tatil|rota|seyahat/.test(text)) return trip
  if (/kahve|duyuru|metin|açiliş|acilis|reklam/.test(text)) return coffee
  if (/mail|e-posta|eposta/.test(text)) return `Kısa bir toplantı daveti örneği hazırladım.

Konu — Yeni proje için ilk görüşme

Merhaba,

Yeni projenin hedeflerini ve ilk adımlarını birlikte belirlemek için çarşamba günü 14.00’te yarım saat ayırabilir misiniz? Saat uygun olursa takvim daveti göndereceğim.

Teşekkürler, iyi çalışmalar.`
  if (/plan|ders|çalişma/.test(text)) return `Bir saatlik çalışma planı deneyelim.

• 5 dakika — Bitirmek istediğin tek bir işi seç.
• 25 dakika — Bildirimleri kapat ve ilk taslağa odaklan.
• 5 dakika — Ekrandan uzaklaşıp kısa bir mola ver.
• 20 dakika — Eksikleri tamamla.
• 5 dakika — Sonucu kontrol et ve bir sonraki adımı yaz.`
  if (/teşekkür|teşekkur|tesekkur|sağ ol|sağol/.test(text)) return "Rica ederim! Yeni bir örnek için “Gezi planla” veya “Kod yaz” diyebilirsin."
  if (/merhaba|selam|nasilsin|hello|kimsin|ne yapabili|^sa$/.test(text)) return intro
  return "Bu soruya özel bir yanıt hazırlamak için canlı yapay zekâ bağlantısı gerekiyor. Şu an örnek yanıtlarla çalışan demodasın. “İstanbul gezisi planla”, “Kahve dükkânı için duyuru yaz” veya “Python ile sayaç yaz” diyerek deneyebilirsin."
}
