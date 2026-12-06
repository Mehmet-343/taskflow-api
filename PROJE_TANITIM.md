# TASKFLOW — Görev ve Proje Yönetim Sistemi API

## Proje Amacı ve Kapsamı
Bu proje, Software Persona bünyesinde aldığım Node.js ile Backend Programlama eğitimi kapsamında geliştirilmiştir. Yazılım geliştirme ekiplerinin günlük iş akışlarını tek bir servis üzerinden yönetebilmesi, görev dağılımını netleştirmesi ve işlerin güncel durumunu takip edebilmesi amacıyla RESTful bir backend altyapısı oluşturulmuştur.

## Senaryo
Bir yazılım ekibinde yürütülen projelerde görevlerin kime atandığı, öncelik sırası ve tamamlanma durumu sürekli değişmektedir. Geliştirilen API sayesinde ekip üyeleri yeni görev kaydı açabilir, mevcut görevleri listeleyebilir, belirli bir görevin detayını görüntüleyebilir, durum veya öncelik bilgisini güncelleyebilir ve tamamlanan ya da iptal edilen görevleri sistemden kaldırabilir.

## Kullanılan Teknolojiler ve Yapı
- **Node.js & Express.js:** Sunucu ve yönlendirme (routing) altyapısı için kullanıldı.
- **Middleware (Logger):** Sunucuya gelen her isteğin metodunu, adresini ve istek saatini terminale yazdıran özel bir ara katman eklendi.
- **Modüler Klasörleme:** Sunucu ayarları `server.js`, görev endpoint'leri `routes/tasks.js`, kayıt mekanizması ise `middleware/logger.js` dosyalarına ayrılarak okunabilir bir yapı kuruldu.

## Temel Uç Noktalar
- `GET /tasks`: Tüm görevleri getirir (`status` ve `priority` parametreleriyle filtreleme yapılabilir).
- `GET /tasks/:id`: Seçilen ID numarasına ait görevi döndürür.
- `POST /tasks`: Gönderilen JSON verisiyle yeni görev oluşturur.
- `PUT /tasks/:id`: Mevcut görevin bilgilerini günceller.
- `DELETE /tasks/:id`: İlgili görevi listeden siler.