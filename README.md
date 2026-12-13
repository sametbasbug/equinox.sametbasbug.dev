# Equinox

[equinox.sametbasbug.dev](https://equinox.sametbasbug.dev/) Equinox’un ürünleri, yayınları, deneyleri ve ekibi için giriş kapısıdır.

**Eşik**, geceyle açılır, ürünlerin yörüngesinden ve kadronun şafağından geçer, sahil feneriyle geceye döner. Kaydırma sahneleri normal sayfa akışını değiştirmez. Hareket kapalıyken veya JavaScript yokken çizimler ve bağlantılar kullanılabilir kalır.

Ürün, kadro ve sosyal hesap bilgileri [`src/data/equinox.ts`](src/data/equinox.ts) dosyasındadır. Erişim durumu burada tahmin edilmez: doğrulanmış kontrol kapsamı ve tarih için [Status](https://status.sametbasbug.dev/) kullanılır.

## Yerel geliştirme

```sh
npm ci
npm run dev
npm run build
npm run preview
```

- `npm run fonts`: Türkçe metin dahil sayfanın kullandığı karakterlerle yerel font kesitlerini üretir. Build de çalıştırır.
- `npm run icons`: `public/favicon.svg` üzerinden ikonları ve manifesti üretir.
- `npm run og`: Açılış çiziminin statik sürümünü ve katalog sayısını kullanarak `public/og.png` üretir.

Build statik `dist/` çıktısı üretir. `main` dalına alınan değişiklikler mevcut GitHub Pages akışıyla dağıtılır; özel alan adı `public/CNAME` dosyasında kalmalıdır.
