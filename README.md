# TODO Uygulaması

Siyah-beyaz tema ile tasarlanmış, minimal ve kullanıcı dostu bir TODO yönetim uygulaması.

## 🎯 Özellikler

- ✅ Todo oluşturma, düzenleme ve silme
- ✅ Todo'ları tamamlandı olarak işaretleme
- ✅ Aktif ve tamamlanmış todo'ları ayrı tab'lerde görüntüleme
- ✅ Todo detay sayfası
- ✅ Siyah-beyaz minimalist tasarım
- ✅ Tarih ve zaman bilgisi
- ✅ TypeScript desteği

## 📱 Ekranlar

### Yapılacaklar (Todo List)
- Aktif (tamamlanmamış) todo'ların listesi
- Her todo için checkbox, başlık ve oluşturulma tarihi
- Floating action button ile yeni todo ekleme
- Todo'ya tıklayarak detay sayfasına gitme

### Geçmiş (History)
- Tamamlanmış todo'ların listesi
- Tamamlanma tarihi bilgisi
- Read-only mod (sadece görüntüleme)

### Todo Detay
- Todo'nun tüm bilgileri
- Düzenleme özelliği
- Silme özelliği
- Tamamlanma durumunu değiştirme

## 🚀 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development server'ı başlat
npx expo start

# iOS simulator'da çalıştır
npx expo start --ios

# Android emulator'da çalıştır
npx expo start --android
```

## 🏗️ Teknoloji Stack'i

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: Expo Router
- **State Management**: React Context API
- **Icons**: Expo Vector Icons (Ionicons)

## 📁 Proje Yapısı

```
todo-app/
├── app/                      # Screens (Expo Router)
│   ├── _layout.tsx          # Root layout with TodoProvider
│   ├── (tabs)/              # Tab navigation
│   │   ├── _layout.tsx      # Tab layout
│   │   ├── index.tsx        # Todo List Screen
│   │   └── history.tsx      # History Screen
│   └── todo/
│       └── [id].tsx         # Todo Detail Screen
├── components/              # Reusable components
│   ├── TodoItem.tsx         # Todo list item
│   ├── TodoForm.tsx         # Todo create/edit form
│   ├── TodoFormModal.tsx    # Modal wrapper for form
│   ├── AddTodoButton.tsx    # Floating action button
│   ├── EmptyState.tsx       # Empty state placeholder
│   └── ui/
│       └── Checkbox.tsx     # Custom checkbox
├── contexts/                # Context providers
│   └── TodoContext.tsx      # Todo state management
├── constants/               # Theme and styles
│   ├── theme.ts
│   └── styles.ts
├── types/                   # TypeScript types
│   └── todo.ts
├── utils/                   # Utility functions
│   └── helpers.ts
└── docs/                    # RFC documents
    ├── README.md
    ├── RFC-001-project-overview.md
    ├── RFC-002-component-architecture.md
    ├── RFC-003-state-management.md
    └── RFC-004-navigation-structure.md
```

## 🎨 Tasarım Sistemi

### Renk Paleti
- Background: `#FFFFFF`
- Text: `#000000`
- Text Light: `#666666`
- Border: `#E0E0E0`
- Accent: `#333333`

### Typography
- Title: 24px, Bold
- Subtitle: 18px, Semibold
- Body: 16px, Regular
- Caption: 12px, Regular

## 📝 RFC Dokümanları

Projenin detaylı planlama ve tasarım dokümanları `docs/` klasöründe bulunmaktadır:

- **RFC-001**: Proje Genel Bakış
- **RFC-002**: Komponent Mimarisi
- **RFC-003**: State Yönetimi
- **RFC-004**: Navigasyon Yapısı

## ⚠️ Notlar

- Bu uygulama AsyncStorage veya backend API kullanmaz
- Tüm veriler in-memory tutulur
- Uygulama yeniden başlatıldığında veriler sıfırlanır
- Development için örnek veriler TodoContext'te tanımlıdır

## 🧪 Development

Uygulama geliştirme modunda örnek verilerle başlar. Production için `contexts/TodoContext.tsx` dosyasındaki `INITIAL_TODOS` array'ini boş bir array olarak değiştirin.

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.




