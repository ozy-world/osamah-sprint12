# Osamah Abbood | Sprint 12

Workintech Frontend Challenge için Figma’daki üçüncü alternatif temel alındı.
[Görev ve değerlendirme](https://github.com/Workintech/FSWeb-Frontend-Challenge) · [Tasarım](https://www.figma.com/design/YuAwEInBB8GqOO7wNosr5j/s12-design-darkmode?node-id=0-1)

## Yerel çalıştırma

Node.js 22 ile proje dizininde `npm ci` ve ardından `npm run dev` çalıştırın.
Üretim sürümü için `npm run build` ve `npm run preview` kullanın.

## Yapı

- src/main.jsx ana sayfayı ve /tasks, /quiz yollarını seçer.
- src/Sections.jsx her bölümü ayrı bileşen olarak tanımlar.
- src/Settings.jsx dil ve tema tercihlerini Context API ile paylaşır. İlk ziyarette sistem teması kullanılır.
- src/data.json iki dildeki metinleri, proje verilerini ve soruları içerir. Profil bağlantıları src/profile.json içindedir.
- src/useProjects.js yalnızca seçili dildeki proje listesini JSONPlaceholder’a gönderir. Bu servis verileri kalıcı olarak kaydetmez. Bağlantı kesilirse yerel içerik ve yeniden deneme düğmesi görünür.
- src/Examples.jsx çalışma listesi ve test uygulamasını içerir. Görevler cihazda saklanır.
- Görseller ve araçlar için Unsplash (photo-1498050108023-c5249f4df085), GitHub profil resmi, Devicon, Inter ve Lucide kullanıldı.

## Yayın ve kontrol

Vercel’de bu klasörü proje kökü olarak seçin. Vite derleme komutu `npm run build`, çıktı dizini `dist`. vercel.json iki uygulamanın doğrudan açılmasını sağlar.

1. Telefon, tablet ve masaüstünde yerleşimi inceleyin.
2. Dili ve temayı değiştirip sayfayı yenileyin.
3. Network panelinde POST isteğini ve yanıtını gösterin. İsteği engelleyip yerel veriyi ve tekrar denemeyi kontrol edin.
4. Görev ekleyin, yenileyin ve tamamlayın. Testi bitirip tekrar başlatın.
5. GitHub, LinkedIn ve e-posta bağlantılarını doğrulayın. Varsa önceki bağımsız projelerin yayın adreslerini de ekleyin.
6. GitHub, canlı site ve Loom bağlantılarını eğitmenle Slack üzerinden paylaşın.
