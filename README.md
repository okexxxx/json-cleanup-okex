# json-cleanup

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/okexxxx/json-cleanup-okex/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/okexxxx/json-cleanup-okex/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)


Program sederhana untuk membersihkan array JSON: menghapus duplikasi berdasarkan `id`, lalu mengurutkan hasil secara numerik ascending.

## Cara pakai

Kirim array JSON via stdin:

```bash
echo '[{"id":2,"name":"dua"},{"id":1,"name":"satu"},{"id":2,"name":"dua-duplikat"}]' | node index.js
```

Contoh keluaran:

```json
[{"id":1,"name":"satu"},{"id":2,"name":"dua"}]
```

## Perilaku

- Input: array JSON melalui `stdin`.
- Item yang memiliki kunci `id` akan di-deduplikasi (pertama kali muncul yang dipertahankan).
- Hasil diurutkan ascending menurut nilai `id` (numeric).
- Output ditulis ke `stdout` sebagai JSON.
- Input bukan array → cetak error ke `stderr` dan keluar dengan kode 1.
- JSON tidak valid → cetak error ke `stderr` dan keluar dengan kode 1.

## Tes

```bash
node test.js
```

## Lisensi

MIT. Lihat file `LICENSE`.
