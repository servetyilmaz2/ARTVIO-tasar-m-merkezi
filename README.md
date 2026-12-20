# Sosyal İçgörü

## OAuth sunucusunu hazırlama

Geliştirme ve OAuth akışlarını çalıştırmak için Node.js 20 veya üzeri gerekir.

1. `.env.example` dosyasını `.env` olarak kopyalayın.
2. `APP_BASE_URL` değerini HTTPS kullanan, herkese açık uygulama adresinizle değiştirin. Her sağlayıcının geliştirici konsoluna aşağıdaki geri dönüş adreslerini tam olarak kaydedin:
   - `/api/oauth/meta/callback`
   - `/api/oauth/linkedin/callback`
   - `/api/oauth/youtube/callback`
   - `/api/oauth/x/callback`
   - `/api/oauth/tiktok/callback`
3. Her platform için kendi geliştirici portalından istemci kimliği ve sırrı alın; bunları yalnızca `.env` dosyasına girin. Uygulama parolası ve token şifreleme anahtarı için güçlü, rastgele değerler belirleyin. Token anahtarı 32 baytın Base64 kodlaması olmalıdır (ör. `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`).
4. `npm start` komutuyla sunucuyu başlatın. Sunucu kimlik doğrulamayı zorunlu tutar ve varsayılan olarak yalnızca `127.0.0.1` üzerinde dinler. Üretimde yalnızca TLS sonlandıran, erişimi kısıtlı bir ters vekil arkasında çalıştırın; doğrudan internete açmayın. Ters vekil farklı bir makinedeyse `HOST=0.0.0.0` ayarını kullanın.

OAuth bağlantısı için her sağlayıcının uygulama incelemesi ve izinleri ayrıca gerekir. Yanıt yazmak için gereken izinler yapılandırmaya eklidir: Meta `pages_manage_engagement`, LinkedIn `w_organization_social_feed`, YouTube `youtube.force-ssl`, X `tweet.write`. Bunlar uygulama onayı ve kullanıcı yetkilendirmesi olmadan çalışmaz. `.env` dosyan varsa eski scope değerlerini güncelle ve hesapları yeniden yetkilendir.

**Otomatik sosyal yanıtlar henüz etkin değildir.** Bu sürüm yorumları platformlardan çekmiyor veya platformlara yanıt yayımlamıyor; mevcut AI yalnızca taslak üretir. Her ağ için yorum eşitleme ve yanıt yazma adaptörü ayrıca bağlanmalıdır. LinkedIn/Meta izinleri geliştirici onayı gerektirir. YouTube yanıtı `youtube.force-ssl` izni ister. TikTok Login Kit temel kullanıcı/video kapsamı sağlar, yorum erişim/yazma izni sağlamaz; TikTok için ayrı onaylı API ürünü gerekir. Bu nedenle otomatik yanıtlar bütün seçili platformlarda şu anda çalışmaz.

## Yapay zekâ yanıt taslağı

`.env` dosyasına OpenAI API anahtarını `OPENAI_API_KEY` olarak girin; kullanılabilir Responses API modelini `OPENAI_MODEL` ile seçin. Anahtar yalnızca sunucuda kalır. Yorum kartındaki yanıt taslağında **Yapay zekâ ile yanıt öner** düğmesi, seçilen yorumu, platformu ve duygu etiketini OpenAI Responses API'ye yollar. İstek `store: false` kullanır. Sağlayıcının veri işleme ve saklama koşulları yine geçerlidir.

Öneri yalnızca düzenlenebilir taslaktır; otomatik yayımlanmaz. Uygulama şu anda yorumları sosyal ağlardan eşitlemediği ve yanıt yayımlamadığı için AI özelliği yalnızca mevcut yorum kartları ile manuel eklenen yorumlarda kullanılabilir. OpenAI anahtarı tanımlı değilse taslak üretimi açık hata verir.

Bağlantı tokenları `.data/connections.json` içinde AES-256-GCM ile şifrelenir. Bu dosyayı ve `.env` dosyasını yedeklerde, kaynak kontrolünde ve istemci tarafında paylaşmayın. Token anahtarı kaybolursa mevcut tokenlar kurtarılamaz.

Arayüzden bir hesabı kaldırmak yerel token kaydını siler; sağlayıcı hesabındaki uygulama iznini iptal etmez. Gerekirse bu izni sağlayıcının güvenlik/uygulama izinleri ayarlarından ayrıca geri çekin.
