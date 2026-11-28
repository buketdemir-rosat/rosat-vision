# Rosat Vision

React ve TypeScript ile hazırlanmış rol bazlı güvenlik yönetim arayüzü. Yönetici panelinde kullanıcı ekleme, düzenleme, silme ve rol atama; tüm panellerde kamera ve saha listeleri bulunur. Operatör ve kullanıcı rolleri kendi özet, kamera ve saha ekranlarına erişir.

## Çalıştırma

```bash
npm install
npm run dev
```

## Docker ile çalıştırma

Docker Desktop çalışırken proje kökünde şu komutları çalıştırın:

```bash
docker build -t rosat-vision .
docker run --rm -p 8080:80 rosat-vision
```

Uygulamayı `http://localhost:8080` adresinde açın. Bu yalnızca yerel çalıştırmadır; uygulamayı internete açmak için barındırma ortamı ve alan adı/yayın yapılandırması gerekir.

## GitHub Pages ile canlı yayın

`main` dalına gönderilen her değişiklik GitHub Actions ile otomatik olarak derlenip GitHub Pages'e yayınlanır. Depo ayarlarında **Settings > Pages > Build and deployment > Source** seçeneğini **GitHub Actions** olarak ayarlayın. Yayın adresi `https://buketdemir-rosat.github.io/rosat-vision/` olacaktır.

## Örnek girişler

Bu girişler yalnızca arayüz demosu içindir; gerçek kimlik doğrulama değildir.

| E-posta | Rol | Şifre |
|---|---|---|
| `admin@rosatvision.com` | Yönetici | `Rosat123!` |
| `operator@rosatvision.com` | Operatör | `Rosat123!` |
| `viewer@rosatvision.com` | Kullanıcı | `Rosat123!` |

Gerçek kullanım öncesinde `src/auth.ts` içindeki örnek doğrulamayı güvenli sunucu tarafı kimlik doğrulama API'sine bağlayın. Şifre sıfırlama işlevi de bir sıfırlama servisine bağlanmalıdır.

Kullanıcı, kamera ve saha kayıtları arayüz demosu için örnek veridir. Kullanıcı yönetimi değişiklikleri yalnızca uygulama belleğinde tutulur; kalıcı kayıt ve erişim kontrolü için sunucu API'si entegrasyonu gerekir.
