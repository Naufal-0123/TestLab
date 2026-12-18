# TestLab — Automation Testing Playground

Website latihan Selenium WebDriver + Java + TestNG. Static site: tanpa build, backend, atau database.

## Isi
- `index.html` — 10 modul latihan, tiap kartu punya panel **Locator & Kode Selenium**.
- `styles.css` — desain terang/gelap otomatis, font 16px, kontras tinggi, responsif.
- `script.js` — logika modul, event log, dan penyimpanan checklist (localStorage).

## Menjalankan
Buka `index.html` di browser, atau gunakan Live Server. Deploy ke Netlify: drag-drop folder ini.

## Modul & ID penting
| Modul | Elemen utama |
|---|---|
| Text Box | `#fullName` `#email` `#submitProfile` `#profileResult` `#nameError` `#emailError` |
| Checkbox/Radio/Dropdown | `#hobbyMusic` `#genderMale` `#department` `#showChoices` `#choiceResult` |
| Button Actions | `#clickMe` `#doubleClickMe` `#rightClickMe` `#buttonResult` |
| Alerts | `#alertBtn` `#confirmBtn` `#promptBtn` `#alertResult` |
| Dynamic & Wait | `#showElement` `#enableButton` `#delayBtn` `#delayedText` `#disabledButton` |
| Date & Upload | `#birthDate` `#fileUpload` `#checkDateFile` |
| Hover & Modal | `#hoverTarget` `#tooltipText` `#openModal` `#modalClose` |
| Web Table | `#employeeTable` `#tableSearch` `#addForm` `#addRow` `.deleteRow` `.editRow` `th[data-sort]` |
| Links | `#homeLink` `#externalLink` |
| Checklist | `#task1` … `#task10` |

## Tips
- `Event log` (kanan bawah) mencatat setiap aksi untuk membantu debugging test.
- Tombol **Reset semua state** mengembalikan halaman ke kondisi awal; panggil di `@BeforeMethod`.
- Skenario negative: submit form kosong, email tanpa `@`, usia di luar 18–65, email duplikat.

Semua data karyawan dummy dan tidak disimpan ke server.
