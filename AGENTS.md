# equinox.sametbasbug.dev

Astro + GitHub Pages ile çalışan Türkçe Equinox giriş kapısı. Hızlı başlamak için [README.md](README.md).

- Ürün, kadro ve sosyal hesaplar `src/data/equinox.ts` dosyasında. Sayıları elle sabitleme; kart ve menüler katalogdan türesin.
- Açılış `src/components/Threshold.astro` içinde. Sahne dekoratif; metin ve hedefler semantik HTML’de kalır. Hareket azaltma tercihinde, küçük ekranlarda ve JavaScript kapalıyken içeriği kaybetme. Kaydırmayı ele geçirme; süslemeler tuş odağını ve dokunma hedeflerini örtmesin.
- Büyüyen katalog için ürün adları ve bağlantıları ilk HTML’den ulaşılabilir olmalı. Mevcut `#kapilar` bağlantısını koru.
- `scripts/make-fonts.mjs` ve `src/styles/fonts.css` aynı Unicode bölmelerini kullanır. Fontlar ve medya yerelde sunulur. `npm run build` fontları yeniden üretir.
- `npm run icons` ve `npm run og` ürettikleri dosyaları repoya koyar. CNAME’i ve 404 sayfasını koru; `main` GitHub Pages dağıtımını tetikler.
