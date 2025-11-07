# 🤖 AI Eğitim & Danışmanlık Web Sitesi

Modern, responsive ve özellik açısından zengin bir yapay zeka eğitim ve danışmanlık web sitesi.

## ✨ Özellikler

### 🎨 Tasarım
- **Modern ve Profesyonel**: Temiz, minimal ve güven verici tasarım
- **Dark/Light Mode**: Otomatik tema değiştirme sistemi
- **Responsive**: Tüm cihazlarda mükemmel görünüm (Mobil, Tablet, Desktop)
- **Animasyonlar**: Kullanıcı deneyimini zenginleştiren yumuşak geçişler

### 📄 Sayfalar
1. **Ana Sayfa** (`index.html`)
   - Hero section
   - Özellikler ve avantajlar
   - Neden biz bölümü
   - CTA (Call to Action) bölümü

2. **Hizmetler** (`hizmetler.html`)
   - AI Eğitimleri
   - Danışmanlık Hizmetleri
   - Altyapı Kurulumu
   - Özelleştirilmiş Çözümler
   - Fiyatlandırma paketleri

3. **Hakkımda** (`hakkimda.html`)
   - Profesyonel profil
   - Uzmanlık alanları
   - İş deneyimi timeline
   - İstatistikler ve başarılar

4. **İletişim** (`iletisim.html`)
   - İletişim formu
   - İletişim bilgileri
   - Harita entegrasyonu için hazır yapı

5. **Randevu** (`randevu.html`)
   - 4 adımlı randevu sistemi
   - Hizmet seçimi
   - Tarih ve saat seçici
   - Otomatik özet

### 🔧 Teknik Özellikler

#### Frontend
- **HTML5**: Semantik ve erişilebilir markup
- **CSS3**: Modern CSS özellikleri
  - CSS Variables (Tema sistemi)
  - Flexbox & Grid
  - Animations & Transitions
- **Vanilla JavaScript**: Dependency yok
  - Tema yönetimi
  - Form validasyonu
  - Smooth scroll
  - Mobile menu

#### Backend Hazırlık
- Form yapıları veritabanı entegrasyonuna hazır
- API endpoint'leri için placeholder'lar
- Güvenlik best practices notları
- Validation kuralları

## 📁 Proje Yapısı

```
AI_AGENCY_WEB-_SAYFASI/
├── index.html              # Ana sayfa
├── hizmetler.html          # Hizmetler sayfası
├── hakkimda.html           # Hakkımda sayfası
├── iletisim.html           # İletişim sayfası
├── randevu.html            # Randevu sayfası
├── css/
│   ├── variables.css       # CSS değişkenleri ve tema
│   ├── style.css           # Ana stil dosyası
│   └── responsive.css      # Responsive tasarım
├── js/
│   ├── theme.js            # Dark/Light mode
│   └── main.js             # Ana JavaScript
├── assets/
│   └── images/             # Görseller için
└── README.md               # Bu dosya
```

## 🚀 Kurulum

### Basit Kullanım
1. Projeyi indirin veya klonlayın
2. `index.html` dosyasını tarayıcıda açın
3. Siteyi inceleyin ve özelleştirin

### Geliştirme Ortamı
```bash
# Live Server ile (VS Code Extension)
# veya herhangi bir local server ile

# Python
python -m http.server 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

## 🎨 Özelleştirme

### Renkler ve Tema
`css/variables.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
  --primary-color: #2563eb;    /* Ana renk */
  --secondary-color: #7c3aed;  /* İkincil renk */
  --accent-color: #10b981;     /* Vurgu rengi */
  /* ... */
}
```

### İçerik
HTML dosyalarındaki içerikleri kendi bilgilerinizle güncelleyin:
- İsim ve şirket bilgileri
- İletişim bilgileri (email, telefon, adres)
- Hizmet açıklamaları
- Fiyatlandırma
- İstatistikler

### Görseller
`assets/images/` klasörüne görsellerinizi ekleyin ve HTML'de referans verin.

## 🔌 Backend Entegrasyonu

### Gerekli API Endpoint'leri

#### 1. İletişim Formu
```javascript
POST /api/contact
Content-Type: application/json

{
  "name": "string",
  "email": "string",
  "phone": "string",
  "subject": "string",
  "message": "string"
}
```

#### 2. Randevu Sistemi
```javascript
POST /api/appointments
Content-Type: application/json

{
  "fullName": "string",
  "company": "string",
  "email": "string",
  "phone": "string",
  "service": "egitim|danismanlik|altyapi|paket",
  "date": "YYYY-MM-DD",
  "time": "HH:MM",
  "notes": "string"
}
```

### Backend Stack Önerileri

#### Node.js + Express + MongoDB
```javascript
// Örnek Express route
app.post('/api/contact', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Python + Flask + PostgreSQL
```python
# Örnek Flask route
@app.route('/api/contact', methods=['POST'])
def create_contact():
    data = request.get_json()
    contact = Contact(**data)
    db.session.add(contact)
    db.session.commit()
    return jsonify({'success': True})
```

## 🔒 Güvenlik

### Önerilen Güvenlik Önlemleri
- [ ] CSRF token implementasyonu
- [ ] Rate limiting (spam koruması)
- [ ] Input sanitization
- [ ] SQL injection koruması
- [ ] XSS koruması
- [ ] HTTPS kullanımı
- [ ] Güvenli email gönderimi
- [ ] GDPR uyumluluğu

### Form Validation
- Email: RFC 5322 standardı
- Telefon: En az 10 karakter
- XSS koruması için input escape
- SQL injection için parameterized queries

## 📱 Browser Desteği

- ✅ Chrome (son 2 versiyon)
- ✅ Firefox (son 2 versiyon)
- ✅ Safari (son 2 versiyon)
- ✅ Edge (son 2 versiyon)
- ✅ Mobile browsers

## 🛠️ Teknolojiler

- HTML5
- CSS3 (Variables, Flexbox, Grid, Animations)
- JavaScript (ES6+)
- Google Fonts (Inter, Poppins)
- Local Storage (tema tercihi)

## 📝 TODO

- [ ] Backend API entegrasyonu
- [ ] Email notification sistemi
- [ ] Google Analytics entegrasyonu
- [ ] SEO optimizasyonu
- [ ] Google Maps entegrasyonu
- [ ] Blog sayfası (opsiyonel)
- [ ] Referanslar/Testimonials bölümü
- [ ] SSL sertifikası kurulumu
- [ ] Production deployment

## 📄 Lisans

Bu proje özel kullanım için geliştirilmiştir.

## 👤 İletişim

Web sitesindeki iletişim bilgilerini güncelleyin:
- 📧 Email: info@aiegitim.com
- 📱 Telefon: +90 (555) 123 45 67
- 📍 Adres: İstanbul, Türkiye

## 🙏 Teşekkürler

Bu web sitesi modern web standartları ve best practices kullanılarak geliştirilmiştir.

---

**Not**: Canlıya almadan önce tüm placeholder içerikleri gerçek verilerle değiştirmeyi unutmayın!
