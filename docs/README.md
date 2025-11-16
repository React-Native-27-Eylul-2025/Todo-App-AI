# TODO Uygulaması - RFC İndeksi

Bu klasör, TODO uygulamasının planlama ve tasarım dokümanlarını içermektedir.

## 📋 RFC Listesi

### [RFC-001: Proje Genel Bakış](./RFC-001-project-overview.md)
**Durum**: Taslak  
**Tarih**: 16 Kasım 2025

Uygulamanın genel yapısı, teması, veri yönetimi yaklaşımı ve fonksiyonel gereksinimleri.

**Ana Konular**:
- Siyah-beyaz tema tasarımı
- Veri yönetimi stratejisi (local state, no persistence)
- Ekran yapısı ve fonksiyonel gereksinimler
- Todo veri modeli
- Teknik gereksinimler ve bağımlılıklar

---

### [RFC-002: Komponent Mimarisi](./RFC-002-component-architecture.md)
**Durum**: Taslak  
**Tarih**: 16 Kasım 2025

Tüm UI komponentlerinin yapısı, props interface'leri ve görsel tasarımları.

**Ana Konular**:
- Komponent hiyerarşisi
- TodoItem komponenti tasarımı
- Screen componentleri
- Utility componentleri (EmptyState, Checkbox)
- Stil sabitleri ve tema
- Performance optimizasyonları
- Accessibility standartları

---

### [RFC-003: State Yönetimi](./RFC-003-state-management.md)
**Durum**: Taslak  
**Tarih**: 16 Kasım 2025

React Context API ile state yönetimi implementasyonu ve data flow.

**Ana Konular**:
- TodoContext implementasyonu
- CRUD operasyonları
- State flow diyagramları
- Local vs Global state stratejisi
- Derived state ve custom hooks
- Performance optimizasyonları (memoization)
- Error handling

---

### [RFC-004: Navigasyon Yapısı](./RFC-004-navigation-structure.md)
**Durum**: Taslak  
**Tarih**: 16 Kasım 2025

Expo Router ile navigasyon mimarisi ve ekranlar arası geçişler.

**Ana Konular**:
- Tab Navigator ve Stack Navigator yapısı
- Screen tanımları ve routing
- Navigation patterns ve best practices
- Modal navigation
- Deep linking (gelecek)
- Accessibility ve gestures
- Testing stratejisi

---

## 🏗️ Uygulama Mimarisi Özeti

### Tech Stack
- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: Expo Router
- **State Management**: React Context API
- **UI Components**: Custom (no library)
- **Icons**: Expo Vector Icons

### Ekranlar
1. **Todo List Screen** - Aktif todoların listesi
2. **Todo Detail Screen** - Todo detayları ve düzenleme
3. **History Screen** - Tamamlanmış todolar

### Temel Özellikler
- ✅ Todo oluşturma, düzenleme, silme
- ✅ Todo tamamlama/tamamlamayı geri alma
- ✅ Aktif ve tamamlanmış todoları görüntüleme
- ✅ Siyah-beyaz minimalist tema
- ✅ Tarih ve zaman bilgisi

### Teknik Kısıtlamalar
- ❌ AsyncStorage kullanılmayacak
- ❌ Backend/API entegrasyonu yok
- ❌ Harici state management kütüphanesi yok
- ✅ Pure in-memory state management

---

## 📁 Proje Yapısı

```
todo-app/
├── app/                      # Screens (Expo Router)
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx         # Todo List Screen
│   │   └── history.tsx       # History Screen
│   └── todo/
│       └── [id].tsx          # Todo Detail Screen
├── components/               # Reusable components
│   ├── TodoItem.tsx
│   ├── AddTodoButton.tsx
│   ├── TodoForm.tsx
│   ├── EmptyState.tsx
│   └── ui/
│       └── Checkbox.tsx
├── contexts/                 # Context providers
│   └── TodoContext.tsx
├── constants/                # Theme, styles
│   ├── theme.ts
│   └── styles.ts
├── hooks/                    # Custom hooks
│   ├── useTodos.ts
│   └── useTodoStats.ts
├── utils/                    # Utility functions
│   └── helpers.ts
├── types/                    # TypeScript types
│   └── todo.ts
└── docs/                     # RFC documents
    ├── README.md             # Bu dosya
    ├── RFC-001-project-overview.md
    ├── RFC-002-component-architecture.md
    ├── RFC-003-state-management.md
    └── RFC-004-navigation-structure.md
```

---

## 🎨 Tasarım Sistemi

### Renk Paleti
```typescript
Colors = {
  background: '#FFFFFF',
  text: '#000000',
  textLight: '#666666',
  border: '#E0E0E0',
  accent: '#333333',
}
```

### Typography
- **Title**: 24px, Bold
- **Body**: 16px, Regular
- **Caption**: 12px, Light

### Spacing
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px

---

## 🚀 Geliştirme Planı

### Phase 1: Foundation (Gün 1-2)
- [ ] Proje setup ve bağımlılık kurulumu
- [ ] Navigasyon yapısını oluştur
- [ ] TodoContext ve state yönetimi
- [ ] Temel stil sabitleri

### Phase 2: Components (Gün 3-4)
- [ ] TodoItem komponenti
- [ ] TodoForm ve modal
- [ ] AddTodoButton
- [ ] EmptyState komponenti
- [ ] Todo List Screen
- [ ] History Screen
- [ ] Todo Detail Screen

### Phase 3: Polish & Testing (Gün 5)
- [ ] UI/UX iyileştirmeleri
- [ ] Accessibility testleri
- [ ] Hata yönetimi
- [ ] Performance optimizasyonları
- [ ] Final testler

---

## 📝 Notlar

- Tüm RFC'ler **Taslak** durumundadır ve geliştirme sürecinde güncellenecektir.
- Feedback ve öneriler için RFC'lere yorum eklenebilir.
- Her RFC bağımsız olarak okunabilir ancak birbirleriyle bağlantılıdır.

---

## 🔗 Kaynaklar

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

**Son Güncelleme**: 16 Kasım 2025
