# 🔗 Model Context Protocol (MCP) Setup untuk Supabase

Panduan ini akan membantu Anda mengintegrasikan Supabase dengan AI tools menggunakan Model Context Protocol (MCP).

## 📋 Prerequisites

- Proyek Supabase yang sudah aktif
- Personal Access Token dari Supabase
- Salah satu IDE yang didukung: Cursor, VS Code, atau Windsurf

## 🔑 Step 1: Buat Personal Access Token

1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Klik pada avatar Anda di pojok kanan atas
3. Pilih **Account Settings**
4. Navigasi ke tab **Access Tokens**
5. Klik **Generate new token**
6. Beri nama token (contoh: "MCP Server Token")
7. **Simpan token ini dengan aman** - Anda tidak akan bisa melihatnya lagi!

## 🏗️ Step 2: Dapatkan Project Reference

1. Buka proyek Supabase Anda
2. Pergi ke **Settings** → **General**
3. Cari **Project Reference** (biasanya berupa string pendek seperti `abcdefghijk`)
4. Salin nilai ini

## ⚙️ Step 3: Konfigurasi IDE

### 🎯 Untuk Cursor

1. File konfigurasi sudah dibuat di `.cursor/mcp.json`
2. Edit file tersebut dan ganti:
   - `<YOUR_PROJECT_REF>` dengan Project Reference Anda
   - `<YOUR_PERSONAL_ACCESS_TOKEN>` dengan Personal Access Token Anda

3. Restart Cursor
4. Buka **Settings** → **MCP**
5. Pastikan status menunjukkan hijau (aktif)

### 💻 Untuk VS Code (dengan Copilot)

1. File konfigurasi sudah dibuat di `.vscode/mcp.json`
2. Edit file tersebut dan ganti:
   - `<YOUR_PROJECT_REF>` dengan Project Reference Anda

3. Restart VS Code
4. Buka Copilot chat dan switch ke mode "Agent"
5. Anda akan diminta memasukkan Personal Access Token saat pertama kali menggunakan

### 🌊 Untuk Windsurf

1. File konfigurasi sudah dibuat di `.windsurf/mcp.json`
2. Edit file tersebut dan ganti:
   - `<YOUR_PROJECT_REF>` dengan Project Reference Anda
   - `<YOUR_PERSONAL_ACCESS_TOKEN>` dengan Personal Access Token Anda

3. Buka Windsurf dan navigasi ke Cascade assistant
4. Klik ikon hammer (MCP), lalu **Refresh**
5. Pastikan status menunjukkan hijau (aktif)

## 🔒 Keamanan

⚠️ **PENTING**: Konfigurasi ini menggunakan mode `--read-only` untuk keamanan. Ini berarti:
- AI hanya bisa membaca data dari database
- Tidak bisa melakukan operasi write/update/delete pada data
- Operasi manajemen proyek (seperti create_project) masih tersedia

## ✅ Step 4: Test Koneksi

1. Buka AI assistant di IDE Anda
2. Coba tanyakan sesuatu tentang database Anda, misalnya:
   ```
   "Tampilkan struktur tabel profiles di database Supabase saya"
   ```
3. AI seharusnya bisa mengakses dan menjelaskan struktur database Anda

## 🛠️ Troubleshooting

### Masalah Umum:

**1. "Invalid access token" error**
- Pastikan Personal Access Token benar dan belum expired
- Regenerate token baru jika perlu

**2. "Project not found" error**
- Periksa Project Reference sudah benar
- Pastikan tidak ada spasi atau karakter tambahan

**3. MCP server tidak aktif**
- Restart IDE Anda
- Periksa format JSON dalam file konfigurasi
- Pastikan semua placeholder sudah diganti

**4. Koneksi timeout**
- Periksa koneksi internet
- Coba restart MCP server dari settings IDE

## 🎯 Fitur yang Tersedia

Setelah setup berhasil, AI assistant Anda bisa:

- 📊 Membaca struktur database dan tabel
- 🔍 Query data dari tabel (read-only)
- 📈 Menganalisis performa query
- 🏗️ Membantu dengan schema design
- 🔐 Menjelaskan Row Level Security policies
- 📝 Generate SQL queries
- 🐛 Debug masalah database

## 📚 Resources Tambahan

- [Dokumentasi MCP Supabase](https://supabase.com/docs/guides/getting-started/mcp)
- [Supabase Security Best Practices](https://supabase.com/docs/guides/platform/security)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/)

---

**💡 Tips**: Gunakan AI assistant untuk membantu debugging, optimasi query, dan memahami struktur database Anda dengan lebih baik!