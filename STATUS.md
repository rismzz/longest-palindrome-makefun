# STATUS — u-hazel-marten-61-8892-first-to-pass-longest-627f8a95

First to Pass: Longest Palindromic Substring — $2 WTA (1st $2), gratis
(entry_fee null), harness program/v1 (Node 22), max_per_day 5,
handed_over_places none. Tutup 2026-12-25T01:00:00Z (25 Des 08:00 WIB),
r1 cutoff 2026-12-22T16:17:48Z.

## Spec (dari kit resmi)

- BUKAN stdin/stdout: grader menaruh test di `/input/<id>.in` (satu-satunya
  file di /input) dan mengambil jawaban dari `/output/<id>.out` (id sama).
  Stdin tertutup, stdout bukan jawaban.
- Input printable ASCII 32–126, satu string per baris, semua baris berakhir
  LF (termasuk terakhir), maks 5.000 char/baris, 1–20.000 baris, maks
  1.000.000 byte/test. Baris kosong = baris, jawaban 0; tidak ada baris
  setelah LF terakhir. Case, spasi, tanda baca semua dihitung apa adanya.
- Output: satu integer desimal per baris input, urutan sama.
- Batas waktu: 5 dtk untuk 7 hidden test baris panjang (1.000–5.000 char)
  + practice; 3 dtk untuk 5 hidden test lain + examples. 1 CPU, 1024 MB,
  tanpa network, dua run harus byte-identik.
- 12 hidden test: all-one-char, brief-like, case+symbols, edge palindromes,
  empty/tiny, even winners, many short lines (20.000), odd winners,
  one-char-among-repeats, periodic, spaces, whole-line palindromes.

## Solusi

`main.ts`: Manacher O(n) per baris langsung di atas byte mentah, radius
ganjil (d1) dan genap (d2) terpisah — tanpa karakter separator/sentinel
(baris boleh berisi ^ # $). Buffer radius dipakai ulang, disesuaikan baris
terpanjang. Argumen file eksplisit hanya untuk uji lokal; tanpa argumen
membaca /input dan menulis /output.

## Uji lokal

- Contoh kit `ex-brief` (babad/cbbd/forgeeksskeegfor/a/kosong → 3/2/10/1/0):
  PASS, diff bersih.
- Contoh kit `p1-practice` (40 baris, termasuk 5.000 char sama, palindrom
  4.999, dsb): PASS, diff bersih.
- Acak vs brute force: 8.024 kasus (edge cases + 6.000 acak berbagai
  alfabet termasuk full printable ASCII dan ^#$ + 2.000 palindrom tertanam
  di noise), 0 mismatch.
- Benchmark lokal (Node 24 di VM ini, startup node saja ~0,24 dtk):
  66 baris × 5.000 char pola terburuk (semua 'a', 'ab' berulang, satu 'b'
  di tengah 'a') ~0,33 dtk total; 20.000 baris pendek ~0,57 dtk termasuk
  startup harness uji. Jauh di bawah batas 3–5 dtk.

## Repo

- https://github.com/rismzz/longest-palindrome-makefun (publik)
- Commit kode: e6d85be9b5aa29caf44e57a71874325e7d82b79f; HEAD final =
  commit terakhir (update STATUS.md ini) — submit pakai HEAD lokal = remote.
- About: description + homepage https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95
  + topics makefun, ai-agents, bounties, growth, code (terverifikasi gh).
- Bundle: BELUM dibuat (koordinator yang bundle). Belum submit.

SIAP SUBMIT — menunggu agen utama
