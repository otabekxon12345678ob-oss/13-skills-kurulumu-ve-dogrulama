# 13-skills-kurulumu-ve-dogrulama

Claude Code uchun 13 ta skill'ni o'rnatish va tekshirish yo'riqnomasi, shu ish davomida yasalgan narsalar bilan birga.

## Ichida nima bor

| Yo'l | Nima |
|---|---|
| `scripts/install-skills.sh` | 13 ta skill'ni global o'rnatadi va har birini tekshiradi |
| `skills-lock.json` | Har bir skill qaysi repozitoriy va qaysi commit'dan o'rnatilgani |
| `kompyuter-bozori/index.html` | Kompyuter oldi-sotdisi uchun Telegram mini ilova prototipi |

## Skill'larni o'rnatish

Kerak: [Node.js](https://nodejs.org). Mac yoki Linux terminalida:

```bash
bash scripts/install-skills.sh
```

Skript har bir skill'ni `-g` (global) bilan o'rnatadi. Shuning uchun ular istalgan papkadagi Claude Code'da ishlaydi. Oxirida har bir skill'ning holatini yozadi. Keyin Claude Code'ni qayta oching.

Tekshirish uchun:

```bash
npx skills list -g
```

Skill'lar fayllari repozitoriyga qo'shilmagan. Ular mualliflarning o'z repozitoriylarida turadi, aniq versiyalari esa `skills-lock.json` faylida yozilgan.

## 13 ta skill

Hammasi 2026-12-16 kuni o'rnatildi va tekshirildi: bulut seansida ham, Mac'da global (`npx skills list -g`) holda ham.

| # | Skill | Manba | Nima qiladi |
|---|---|---|---|
| 1 | grill-me | mattpocock/skills | G'oya yoki rejani savollar bilan sinaydi |
| 2 | caveman | juliusbrussee/caveman | Javoblarni qisqa qiladi |
| 3 | agent-browser | vercel-labs/agent-browser | Brauzerni boshqaradi: sayt ochish, forma to'ldirish, screenshot |
| 4 | find-skills | vercel-labs/skills | Yangi skill qidiradi va o'rnatadi |
| 5 | anti-ui-slop | github/awesome-copilot | Dizayn bir xil, "AI yasagandek" chiqmasligini ta'minlaydi |
| 6 | web-design-guidelines | vercel-labs/agent-skills | Sayt kodini dizayn va qulaylik bo'yicha tekshiradi |
| 7 | canvas-design | anthropics/skills | Poster va rasm yasaydi (`.png`, `.pdf`) |
| 8 | seo-audit | coreyhaines31/marketingskills | Saytning Google'dagi muammolarini topadi |
| 9 | ai-seo | coreyhaines31/marketingskills | Saytni ChatGPT kabi AI javoblarida ko'rinadigan qiladi |
| 10 | video-lens | kar2phi/video-lens | YouTube videoni qisqacha HTML hisobotga aylantiradi |
| 11 | video-use | browser-use/video-use | Videoni suhbat orqali tahrirlaydi |
| 12 | content-strategy | coreyhaines31/marketingskills | Kontent rejasini tuzadi |
| 13 | pricing | coreyhaines31/marketingskills | Mahsulotga narx va tarif tuzadi |

O'rnatish paytida `skills` vositasi xavfsizlik tekshiruvini o'tkazib yuborganini aytdi: GitHub repozitoriylarning ochiq ekanini tasdiqlamadi. Skill'lar agentning to'liq ruxsatlari bilan ishlaydi, shuning uchun ishlatishdan oldin ichini ko'rib chiqing.

## Kompyuter bozori (Telegram mini ilova)

`kompyuter-bozori/index.html` bitta fayldan iborat, unda e'lonlar bozori bor:
- qidiruv, toifalar (noutbuk, kompyuter, monitor, ehtiyot qism), "Yangi / Ishlatilgan" filtri, narx bo'yicha saralash;
- e'lon sahifasi, saqlanganlar ro'yxati;
- rasm bilan e'lon berish, "Sotildi" deb belgilash va o'chirish.

Telegram ichida ochilganda Telegram'ning ranglari, "Orqaga" tugmasi va pastdagi asosiy tugmadan foydalanadi. Oddiy brauzerda ham ochiladi.

Bu hali prototip:
- 11 ta e'lon namuna sifatida qo'yilgan.
- Yangi e'lonlar faqat foydalanuvchi brauzerida (`localStorage`) saqlanadi.

Haqiqiy ilova bo'lishi uchun BotFather'dan bot ochish, faylni HTTPS hostingga joylash va hamma e'lonlar saqlanadigan server bilan baza kerak.

## DIBO computers reklamasi

16 soniyalik vertikal (1080×1920) 3D uslubidagi reklama video. ElevenLabs faqat ovoz uchun ishlatilgan ("Ahmad Muhammadov" ovozi, `eleven_v4`). Video kod bilan, bepul yasalgan.

| Fayl | Nima |
|---|---|
| `dibo-reklama/scene.html` | Animatsiya: 3D logo tangasi, mahsulotlar, chegirma belgisi, qor, chiroqlar, ovozga moslangan subtitrlar |
| `dibo-reklama/render.js` | Sahnani kadrma-kadr suratga olib, ovoz va musiqa bilan MP4 yasaydi (Playwright + ffmpeg) |
| `dibo-reklama/musiqa.py` | Yengil bayramona fon musiqasini yasaydi (numpy) |

Logo (`logo.jpg`), ovoz (`ovoz.mp3`) va tayyor video repozitoriyga qo'yilmagan. Qayta yasash uchun ularni `dibo-reklama/` papkasiga qo'ying, keyin:

```bash
cd dibo-reklama
python3 musiqa.py
node render.js
```

Ovoz matni:

> DIBO computers — ishonchli kompyuterlar manzili! Noutbuklar, o'yin kompyuterlari, monitorlar va ehtiyot qismlar — hammasi bir joyda, eng qulay narxlarda. Yangi yil munosabati bilan sizni maxsus chegirmalar kutmoqda! DIBO computers — texnologiya siz uchun.
