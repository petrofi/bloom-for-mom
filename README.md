# BloomForMom

**Tek tıkla açan dijital çiçek sürprizi — Anneler Günü'ne özel.**

Annen için kişisel bir mesaj yaz, çiçek temanı seç, oluşan linki paylaş. Link açıldığında animasyonlu bir çiçek açılır, mesajın görünür ve yumuşak bir melodi çalar.

Sıfır backend. Sıfır veritabanı. Tamamen tarayıcıda çalışır.

---

## Özellikler

- 4 farklı çiçek teması (Pembe Bahçe, Lavanta Rüyası, Güneşli Papatya, Gece Yıldızları)
- CSS tabanlı çiçek açılış animasyonu
- Kişisel mesaj ve gönderen adı
- Web Audio API ile yumuşak melodi (harici dosya yok)
- Paylaşılabilir link (URL query parametreleri)
- Mobil uyumlu, responsive tasarım
- Klavye erişilebilirliği ve `prefers-reduced-motion` desteği
- Minimum bağımlılık: sadece React + Vite

---

## Kurulum

```bash
git clone https://github.com/kullaniciadi/bloom-for-mom.git
cd bloom-for-mom
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

## Build

```bash
npm run build
npm run preview
```

---

## Kullanım

1. Gönderen adını ve özel mesajını yaz
2. Çiçek temasını seç
3. "Sürprizi Oluştur" butonuna tıkla
4. Oluşan linki kopyala ve paylaş


## Deploy

Projeyi internete deploy etmeden linkler sadece yerel bilgisayarınızda çalışır. Ücretsiz deploy seçenekleri:

### Vercel

1. GitHub reposunu [vercel.com/new](https://vercel.com/new) adresinden bağlayın
2. Framework: Vite
3. Deploy otomatik başlar

### Netlify

1. [app.netlify.com](https://app.netlify.com/start) adresinden GitHub reposunu bağlayın
2. Build komutu: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

1. `vite.config.ts` içinde `base` değerini güncelleyin:
   ```ts
   base: '/bloom-for-mom/'
   ```
2. `npm run build` çalıştırın
3. `dist` klasörünü GitHub Pages'a deploy edin

> **Not:** SPA routing için deploy platformuna göre rewrite kuralı eklemeniz gerekebilir.

---

### Tema ekleme

`src/utils/themes.ts` dosyasına yeni tema ekleyin:

```typescript
ocean: {
  id: 'ocean',
  name: 'Okyanus Mavisi',
  primary: '#4a90d9',
  secondary: '#d4e6f9',
  background: '#f5f9ff',
  accent: '#6bc5a0',
  emoji: '🌊',
},
```

### Animasyonlar

- Çiçek yaprak sayısı: `FlowerBloom` componentinin `petalCount` prop'u
- Petal yoğunluğu: `PetalField` componentinin `intensity` prop'u (1-5)
- Keyframe süreleri: `src/styles/animations.css`
- Melodi notaları: `src/utils/audio.ts` içindeki `notes` dizisi

---

## Katkıda Bulunma

1. Fork edin
2. Branch oluşturun: `git checkout -b feature/yeni-ozellik`
3. Commit edin: `git commit -m 'feat: yeni özellik'`
4. Push edin: `git push origin feature/yeni-ozellik`
5. Pull Request açın

---

## Teknolojiler

- React 19
- Vite
- TypeScript
- CSS (vanilla)
- Web Audio API

---

## Lisans

MIT — Detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

*Küçük bir kod, büyük bir mutluluk.*
