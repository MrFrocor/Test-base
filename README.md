# Test-base: концепт сайту ПП «333»

Концепт редизайну сайту клінінгової компанії ПП «333» (333lv.com.ua) на [Astro](https://astro.build).

## Запуск

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # готовий сайт у dist/
```

## Де лежить вміст

Тексти, послуги й ціни зберігаються не в коді, а в JSON-файлах. Пізніше їх редагуватиме адмінка:

- `src/content/site.json`: контакти, перший екран, цифри, переваги, кроки, FAQ
- `src/content/services.json`: послуги, їх опис, що входить і ціни

Ціни в `services.json` поки приклади, їх треба замінити на справжні.

Форми працюють у демо-режимі: заявка нікуди не надсилається.

## Фото

- `public/images/hero.webp`, `svc-*.webp`, `work-*.webp`: стокові фото з [Unsplash](https://unsplash.com/license) (безкоштовна ліцензія, комерційне використання дозволене). Перед запуском справжнього сайту їх краще замінити фото самої компанії.
- `public/images/work-mall-1.jpg`, `work-mall-2.jpg` і `public/images/logos/*`: фото та логотипи клієнтів зі старого сайту 333lv.com.ua.

ID фото на Unsplash (адреса: `https://unsplash.com/photos/<id>`): hero `CVcIMnH_7so`, прибирання `Iu6parQAO-U`, хімчистка `5TXz228u4eo`; решту можна знайти за назвою файлу пошуком на Unsplash.

## Шаблони сайтів

Готові сторінки лежать у `public/` і відкриваються за окремими адресами:

- `public/steli/`: натяжні стелі, https://mrfrocor.github.io/Test-base/steli/
- `public/vikna/`: вікна і двері, https://mrfrocor.github.io/Test-base/vikna/
- `public/steli-2/`: натяжні стелі, вечірній варіант, https://mrfrocor.github.io/Test-base/steli-2/
- `public/steli-3/`: натяжні стелі, світлий варіант, https://mrfrocor.github.io/Test-base/steli-3/
- `public/vikna-2/`: вікна і двері, запітніле скло, https://mrfrocor.github.io/Test-base/vikna-2/
- `public/vikna-3/`: вікна і двері, конструктор, https://mrfrocor.github.io/Test-base/vikna-3/
- `public/stoma/`: стоматологія, https://mrfrocor.github.io/Test-base/stoma/
- `public/stoma-2/`: стоматологія, відбілювання, https://mrfrocor.github.io/Test-base/stoma-2/
- `public/stoma-3/`: стоматологія, сімейна, https://mrfrocor.github.io/Test-base/stoma-3/
- `public/dakhy/`: дахи й фасади, https://mrfrocor.github.io/Test-base/dakhy/
- `public/dakhy-2/`: дахи й фасади, ремонт даху, https://mrfrocor.github.io/Test-base/dakhy-2/
- `public/dakhy-3/`: дахи й фасади, утеплення, https://mrfrocor.github.io/Test-base/dakhy-3/
- `public/salon/`: салон краси, https://mrfrocor.github.io/Test-base/salon/
- `public/salon-2/`: салон краси, фарбування волосся, https://mrfrocor.github.io/Test-base/salon-2/
- `public/salon-3/`: салон краси, догляд і масаж, https://mrfrocor.github.io/Test-base/salon-3/
- `public/kukhni/`: кухні й меблі, https://mrfrocor.github.io/Test-base/kukhni/
- `public/remont/`: ремонт квартир, https://mrfrocor.github.io/Test-base/remont/
- `public/sonce/`: сонячні панелі, https://mrfrocor.github.io/Test-base/sonce/
- `public/klimat/`: кондиціонери й опалення, https://mrfrocor.github.io/Test-base/klimat/
- `public/vorota/`: ворота, паркани, навіси, https://mrfrocor.github.io/Test-base/vorota/
- `public/skhody/`: сходи, скло, душові, https://mrfrocor.github.io/Test-base/skhody/
- `public/avto/`: автосервіс і детейлінг, https://mrfrocor.github.io/Test-base/avto/
- `public/klining/`: клінінг і хімчистка, https://mrfrocor.github.io/Test-base/klining/
- `public/vet/`: ветклініка й грумінг, https://mrfrocor.github.io/Test-base/vet/
- `public/kosmet/`: косметологія та масаж, https://mrfrocor.github.io/Test-base/kosmet/
- `public/pereizd/`: перевезення й переїзди, https://mrfrocor.github.io/Test-base/pereizd/
- `public/sad/`: ландшафт і автополив, https://mrfrocor.github.io/Test-base/sad/
- `public/shkola/`: мовні школи й гуртки, https://mrfrocor.github.io/Test-base/shkola/
- `public/foto/`: фотографи й ведучі, https://mrfrocor.github.io/Test-base/foto/
- `public/pravo/`: юристи та бухгалтери, https://mrfrocor.github.io/Test-base/pravo/
- `public/khatky/`: оренда будиночків і бань, https://mrfrocor.github.io/Test-base/khatky/
- `public/kukhni-2/`: шафи-купе й гардеробні, https://mrfrocor.github.io/Test-base/kukhni-2/
- `public/remont-2/`: ванна під ключ, https://mrfrocor.github.io/Test-base/remont-2/
- `public/sonce-2/`: сонячні станції для бізнесу, https://mrfrocor.github.io/Test-base/sonce-2/
- `public/klimat-2/`: опалення, https://mrfrocor.github.io/Test-base/klimat-2/
- `public/vorota-2/`: гаражні ворота, https://mrfrocor.github.io/Test-base/vorota-2/
- `public/skhody-2/`: скляні перегородки, https://mrfrocor.github.io/Test-base/skhody-2/
- `public/avto-2/`: шиномонтаж, https://mrfrocor.github.io/Test-base/avto-2/
- `public/klining-2/`: хімчистка меблів, https://mrfrocor.github.io/Test-base/klining-2/
- `public/vet-2/`: грумінг, https://mrfrocor.github.io/Test-base/vet-2/
- `public/kosmet-2/`: студія догляду за шкірою, https://mrfrocor.github.io/Test-base/kosmet-2/
- `public/sad-2/`: проєктування саду, https://mrfrocor.github.io/Test-base/sad-2/
- `public/pereizd-2/`: перевезення між містами, https://mrfrocor.github.io/Test-base/pereizd-2/
- `public/shkola-2/`: дитячі гуртки, https://mrfrocor.github.io/Test-base/shkola-2/
- `public/foto-2/`: сімейний фотограф, https://mrfrocor.github.io/Test-base/foto-2/
- `public/pravo-2/`: перевірка договорів, https://mrfrocor.github.io/Test-base/pravo-2/
- `public/khatky-2/`: зимові хатки з чаном, https://mrfrocor.github.io/Test-base/khatky-2/
- `public/portfolio/`: сайт-портфоліо з усіма прикладами, тепер перехід на https://sait-order.online

Назви, телефони й ціни в них умовні, тому від пошуку Google вони закриті (`noindex`). Заявки нікуди не надсилаються. Фото з Unsplash, шрифт Fixel (OFL).
