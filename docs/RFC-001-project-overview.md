# RFC-001: TODO Uygulaması - Proje Genel Bakış

## Meta Bilgiler
- **RFC Numarası**: 001
- **Başlık**: TODO Uygulaması - Proje Genel Bakış
- **Yazar**: Development Team
- **Durum**: Taslak
- **Tarih**: 16 Kasım 2025

## Özet

Bu RFC, siyah-beyaz tema ile tasarlanmış, basit bir TODO uygulamasının genel yapısını ve gereksinimlerini tanımlar. Uygulama, local state yönetimi kullanarak (async storage veya API olmadan) çalışacak, React Native Expo ile geliştirilecektir.

## Motivasyon

Kullanıcıların günlük görevlerini yönetebilecekleri, minimal ve kullanıcı dostu bir mobil uygulama geliştirmek. Uygulama, gereksiz karmaşıklıklardan arındırılmış, temel TODO yönetimi işlevselliğini sağlayacaktır.

## Detaylı Tasarım

### 1. Genel Özellikler

#### 1.1 Tema ve Görünüm
- **Renk Paleti**: Siyah-beyaz monokromatik tema
- **Background**: Beyaz (#FFFFFF)
- **Text**: Siyah (#000000)
- **Borders/Lines**: Açık gri (#E0E0E0)
- **Accent**: Koyu gri (#333333)

#### 1.2 Veri Yönetimi
- **Yöntem**: React State (useState, useContext)
- **Kalıcılık**: Yok (uygulama yeniden başlatıldığında veriler sıfırlanır)
- **Veri Yapısı**: In-memory JavaScript nesneleri/dizileri

### 2. Ekran Yapısı

#### 2.1 Tab Navigation
Uygulama iki ana tab içerecek:
1. **Todo Tab** (Aktif Todolar)
2. **History Tab** (Geçmiş Todolar)

#### 2.2 Ekranlar

##### 2.2.1 Todo Listesi Ekranı
- Tamamlanmamış todoların listesi
- Her satırda bir TODO item
- Floating action button ile yeni todo ekleme
- Swipe veya uzun basma ile todo'yu silme/tamamlama

##### 2.2.2 Todo Detay Ekranı
- Todo'nun tüm bilgileri
- Başlık (düzenlenebilir)
- Açıklama alanı (opsiyonel)
- Oluşturulma tarihi
- Tamamlanma durumu değiştirme
- Silme butonu

##### 2.2.3 Geçmiş Todolar Ekranı
- Tamamlanmış todoların listesi
- Tamamlanma tarihi bilgisi
- Okuma modunda (düzenleme yok)
- Silme özelliği

### 3. Todo Item Veri Modeli

```typescript
interface Todo {
  id: string;
  title: string;
  description?: string; // null olabilir.
  createdAt: Date;
  completedAt?: Date;
  isCompleted: boolean;
}
```

### 4. Fonksiyonel Gereksinimler

#### 4.1 Todo Oluşturma
- Kullanıcı yeni todo ekleyebilmeli
- Minimum bir başlık gerekli
- Oluşturulma tarihi otomatik atanmalı

#### 4.2 Todo Güncelleme
- Todo'nun başlığı ve açıklaması düzenlenebilmeli
- Tamamlanma durumu değiştirilebilmeli

#### 4.3 Todo Silme
- Kullanıcı todo'yu silebilmeli
- Silme işlemi geri alınamaz

#### 4.4 Todo Listeleme
- Aktif todolar: Tamamlanmamış todolar gösterilmeli
- Geçmiş todolar: Tamamlanmış todolar gösterilmeli
- Her iki liste de kronolojik sırada (en yeni üstte)

### 5. UI/UX Gereksinimleri

#### 5.1 Todo Item Komponenti
Soldan sağa düzen:
1. **Checkbox**: İsCompleted kontrolü (24x24px)
2. **Content Area**:
   - **Title**: Ana başlık (16px, bold)
   - **Created Date**: Küçük font (12px, light gray)
3. **Touch Target**: Tıklanabilir alan detay sayfasına gider

#### 5.2 Responsive Tasarım
- Telefon ekranlarına optimize
- Safe area insets kullanımı
- Keyboard avoiding view

### 6. Teknik Gereksinimler

#### 6.1 Platform
- **Framework**: React Native (Expo)
- **Dil**: TypeScript
- **Min iOS**: 13.0
- **Min Android**: API 21 (Android 5.0)

#### 6.2 Bağımlılıklar
- React Navigation (Tab ve Stack navigasyon)
- Expo Vector Icons
- React Native Gesture Handler (optional, swipe için)

#### 6.3 State Yönetimi
- React Context API
- Local component state
- No external state management library

## Alternatipler

### 6.1 AsyncStorage Kullanımı
**Red**: Proje gereksinimleri gereği async storage kullanılmayacak. Gelecekte eklenebilir.

### 6.2 Redux/MobX Kullanımı
**Red**: Basit yapı için gereksiz karmaşıklık oluşturur. Context API yeterli.

### 6.3 Backend Entegrasyonu
**Red**: İlk versiyon için scope dışı.

## Başarı Kriterleri

1. ✅ Kullanıcı todo oluşturabilmeli
2. ✅ Kullanıcı todo'yu tamamlayabilmeli
3. ✅ Kullanıcı todo detaylarını görebilmeli
4. ✅ Tamamlanmış todolar history tab'de görünmeli
5. ✅ Siyah-beyaz tema tutarlı uygulanmalı
6. ✅ Uygulama akıcı çalışmalı (60fps)

## Zaman Çizelgesi

- **Phase 1**: Temel navigasyon ve ekran yapısı (2 gün)
- **Phase 2**: Todo CRUD işlemleri (2 gün)
- **Phase 3**: UI polish ve test (1 gün)
- **Toplam**: ~5 gün

## Kaynaklar

- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)

## Geri Bildirim ve Onay

Bu RFC, tüm takım üyelerinin gözden geçirmesi ve onayı için açıktır.

---

**Güncellemeler:**
- v1.0 - İlk taslak oluşturuldu (16 Kasım 2025)
