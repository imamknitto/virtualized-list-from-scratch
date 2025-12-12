# Virtualized List from Scratch

Implementasi komponen virtualized list sederhana menggunakan React dan TypeScript. Komponen ini memungkinkan render list dengan jumlah item besar secara efisien dengan hanya merender item yang terlihat di viewport.

## Fitur

- ✅ Virtualisasi vertikal untuk list panjang
- ✅ Hanya merender item yang terlihat di viewport
- ✅ Performa optimal untuk ribuan item
- ✅ TypeScript support
- ✅ Customizable dengan props

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Cara Menggunakan

### Instalasi

```bash
npm install
```

### Menjalankan Development Server

```bash
pnpm run dev
```

### Build untuk Production

```bash
pnpm run build
```

## Contoh Penggunaan

```tsx
import { VirtualizedList } from "./components";

<VirtualizedList
  itemLength={100000}
  itemHeight={50}
  windowHeight={200}
  renderItem={({ index, style }) => <div style={style}>Item {index}</div>}
/>;
```

## Props

- `itemLength`: Jumlah total item dalam list
- `itemHeight`: Tinggi setiap item dalam pixel
- `windowHeight`: Tinggi viewport/window yang terlihat
- `renderItem`: Fungsi untuk merender setiap item
- `className`: Class name tambahan (opsional)

## TODO

- [ ] Dynamic/Measure item height
- [ ] Horizontal Virtualized List
- [ ] Window/Viewport Based Virtualized List
