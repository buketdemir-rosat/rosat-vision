# Rosat Vision

React ve TypeScript ile hazırlanmış rol bazlı güvenlik yönetim arayüzü. Yönetici panelinde kullanıcı ekleme, düzenleme, silme ve rol atama; tüm panellerde kamera ve saha listeleri bulunur. Operatör ve kullanıcı rolleri kendi özet, kamera ve saha ekranlarına erişir.

## Çalıştırma

```bash
npm install
npm run dev
```

## Örnek girişler

Bu girişler yalnızca arayüz demosu içindir; gerçek kimlik doğrulama değildir.

| E-posta | Rol | Şifre |
|---|---|---|
| `admin@rosatvision.com` | Yönetici | `Rosat123!` |
| `operator@rosatvision.com` | Operatör | `Rosat123!` |
| `viewer@rosatvision.com` | Kullanıcı | `Rosat123!` |

Gerçek kullanım öncesinde `src/auth.ts` içindeki örnek doğrulamayı güvenli sunucu tarafı kimlik doğrulama API'sine bağlayın. Şifre sıfırlama işlevi de bir sıfırlama servisine bağlanmalıdır.

Kullanıcı, kamera ve saha kayıtları arayüz demosu için örnek veridir. Kullanıcı yönetimi değişiklikleri yalnızca uygulama belleğinde tutulur; kalıcı kayıt ve erişim kontrolü için sunucu API'si entegrasyonu gerekir.
