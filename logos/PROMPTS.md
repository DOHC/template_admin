# Создание и экспорт изображений

Изображения созданы и подготовлены встроенным генератором изображений ChatGPT. SVG получены отдельно цветной векторной трассировкой готовых PNG.

## Apak.КВН

Исходные референсы: утверждённые логотипы ApakID и Apak.Hosting из чата. Требование пользователя: тот же робот и щит, маска, преодоление сетевых барьеров. Для новой версии выбрана фиолетовая гамма.

### Промпт генерации

```text
Use case: logo-brand.
Create ONE polished brand badge logo for "Apak.КВН". This is a new sibling logo in the existing Apak product family.
Input image 1 (ApakID) and image 2 (Apak.Hosting) are visual style and badge-proportion references, not subjects to copy unchanged.
Preserve the distinctive tall rounded shield shape with slightly domed top and rounded bottom point, a thick white inner border, a colored outer rim, an opaque very dark interior, the same friendly glossy white robot mascot with rounded helmet and dark faceplate, smooth vector-like shading, bold clean outlines, a swooping orbital ribbon, and a large bold white wordmark in the lower-middle.
The robot breaks through network barriers: a dynamic, confident yet friendly robot lunges forward with one large white fist through a fractured stylized digital firewall made of luminous rectangular grid tiles. Broken grid fragments fly outward inside the shield; a second broken network gate behind it and an open padlock / connected globe symbol suggest free passage through all network barriers. Keep this clean and legible, not cluttered.
The robot wears a clearly recognizable superhero / ninja-style purple eye mask with small tied ribbon ends; its smiling luminous eyes remain visible. No human face, no weapons, no grim imagery. Mask should feel like a mischievous anonymous network hero, in the same cute mascot style.
Use distinct rich violet and electric purple accents with lilac highlights to distinguish this project from ApakID blue, Monitoring green, and Hosting orange. White robot, charcoal deep-purple interior. Violet orbital swoosh under robot.
The lower badge beneath the name contains a compact open padlock and connected network nodes motif, consistent with the small interface icon in the Hosting reference. Maintain strong centered badge silhouette and professional logo balance.
Text must read EXACTLY "Apak.КВН". The prefix A p a k is Latin, dot, followed by Cyrillic capital К В Н. In visible glyphs: Apak.КВН. Do not write VPN, KBN, KBH, KVN, or other words. Large bold clean white sans-serif centered, all letters fully readable.
Output a single isolated finished logo on a truly transparent background (alpha). ONLY outside the shield is transparent; the complete interior is opaque dark purple/black. Preserve a crisp closed border with a little transparent padding on every side. No solid exterior background, no checkerboard pattern drawn into the image, no mockup, no caption.
```

## Прозрачные версии ApakID, Apak.Monitoring и Apak.Hosting

Каждый утверждённый оригинал использован как отдельная входная картинка. Задание: убрать только внешний чёрный фон за пределами щита, сохранить тёмную внутреннюю заливку, рисунок робота, надпись, цвет, форму и пропорции; результат — PNG с настоящим альфа-каналом. Прозрачные версии подготовлены встроенным генератором, поэтому они являются производными от предоставленных оригиналов.

Основной промпт; `{name}` заменяется на точное название соответствующего проекта:

```text
Use case: background-extraction. Image 1 is the exact FINAL APPROVED {name} logo to edit. ONLY remove the solid black rectangular exterior background outside the shield silhouette and make that exterior genuinely transparent (alpha 0). This is a precision cutout/export, not a redesign. Preserve the whole logo within and including the colored outer shield border pixel-faithfully: shape, size, placement, dark opaque shield interior, white robot, eyes, hands, accessories, swoosh, colors, highlights, all text and typography exactly as shown. Text stays exactly "{name}". Keep the same square canvas, composition, spacing, and border outlines. Keep dark areas INSIDE the shield fully opaque. Do not add a shadow, new outline, glow, checkerboard pattern, or background. Crisp smoothly antialiased outer edge. Export PNG RGBA.
```

Для Monitoring выбрана версия после дополнительной очистки внешнего контура встроенным генератором. Все итоговые PNG проверены по альфа-каналу; Hosting и Monitoring дополнительно просмотрены на светлом фоне, Hosting — также на тёмном.

## Векторный экспорт

Цветная трассировка VTracer 0.6.15, `color / stacked / spline`. Параметры: `filter_speckle=8`, `color_precision=6`, `layer_difference=16`, `corner_threshold=60`, `length_threshold=4`, `max_iterations=10`, `splice_threshold=45`, `path_precision=2`. При переводе в вектор используется порог альфа-канала 128; сами PNG не изменяются.

Каждый SVG содержит `viewBox="0 0 1254 1254"`, название проекта и векторные контуры. Внешние ресурсы, шрифты и встроенные растровые изображения не используются. Итоговые SVG отрендерены и визуально проверены на белом фоне.

## APAK.notifications

Полный логотип создан 23 декабря 2026 года встроенным генератором изображений. Референсы: ApakID — характер и внешний вид робота; Apak.Hosting — форма щита и композиция; существующий фавикон Notifications — золотисто-жёлтая гамма. Выбрана рация как устройство связи. Надпись: `APAK.notifications`.

### Промпт генерации

```text
Use case: logo-brand.
Create ONE finished full-size brand logo for "APAK.notifications", a service for notifications and communications, as a sibling of the supplied Apak logos.
Reference image 1 (ApakID) defines the exact familiar mascot: cute friendly white robot with rounded helmet, dark faceplate, curved happy eyes, round ear discs, rounded hands and clean dark contours.
Reference image 2 (Apak.Hosting) defines the family composition: a rounded tall shield, thick colored exterior rim, white inset border, dark opaque interior, large robot in the upper two thirds, an orbital swoosh and bold centered wordmark, with one small thematic icon underneath.
Reference image 3 (Notifications bell favicon) is ONLY the established GOLDEN-YELLOW color identity; do not copy it as the full illustration.
The robot must be the same recognisable character, now actively using a HANDHELD TWO-WAY RADIO / WALKIE-TALKIE. One rounded white hand holds a clearly recognizable dark radio near the robot's cheek; the radio has a short antenna, a simple speaker grille, a small golden screen and a large side talk button. Pose is friendly, alert and helpful, as if delivering an important message. The other hand can lightly support the device. Keep the radio large enough to identify immediately. Do not include a tablet, server stack or phone.
Color identity: bright GOLDEN YELLOW and warm lemon-gold highlights, with deep charcoal / very dark warm-brown shield interior, white mascot and restrained pale-gray shading. Main accent approximately #FFC400, light gold #FFE66A, dark interior #211819. Keep the primary accent visibly YELLOW-GOLD, not Hosting orange, not blue, not green, not purple. Use the same polished smooth vector-style illustration quality and restrained glossy shading as the references.
A simple gold signal-wave motif near the radio can communicate transmission. Below the wordmark place ONE compact white-and-gold notification chat-bubble symbol containing a bell. Avoid clutter and unnecessary small icons. Retain the characteristic broad golden orbital swoosh under the robot.
Render the brand text EXACTLY as "APAK.notifications": uppercase A P A K, a period, then lowercase n o t i f i c a t i o n s. One centered horizontal line, bold clean white sans-serif, fully readable and carefully spelled. No other lettering, labels or slogans.
Preserve the recognizable family shield silhouette and well-balanced composition. Square canvas with a comfortable transparent margin around every outer edge, no cropping.
Output a finished logo with a genuinely transparent exterior (alpha). Only the area OUTSIDE the shield is transparent. The complete shield interior, robot, lettering and device must be fully opaque. No backdrop, no mockup, no checkerboard texture, no exterior shadow, no fuzzy halo or detached particles. Crisp clean closed outer outline.
```

PNG получен с прозрачным внешним фоном, размер 1254 × 1254, RGBA. Отдельно проверен на белом и тёмном фоне. SVG подготовлен цветной трассировкой VTracer 0.6.15 по общим параметрам выше; размеры и viewBox — 1254 × 1254. Контуры сохраняют рисунок и надпись, часть градиентов воспроизводится упрощёнными цветовыми областями.

Свечение двух глаз дополнительно сглажено средствами самого SVG: мелкие ступенчатые контуры ореола заменены золотистыми копиями центральных контуров с двумя фильтрами `feGaussianBlur`. Белые центральные контуры глаз сохранены. Сравнение рендеров подтвердило, что за пределами области глаз изображение не изменилось. В итоговом SVG 129 контуров и 2 фильтра, встроенных растров и внешних зависимостей нет.



## APAK.unit

Полный логотип создан 23 декабря 2026 года по референсам ApakID, Apak.Hosting и APAK.notifications. Точное имя выбрано пользователем: `APAK.unit`. Основная палитра — кораллово-красная, белая и тёмная графитовая. Робот сканирует маркировку на коробке; круговые стрелки обозначают синхронизацию, стеллаж с меткой — местоположение товара. Мозаичный код на коробке является элементом иллюстрации и не содержит данных реального товара.

### Промпт генерации

```text
Use case: logo-brand.
Create ONE finished full-size brand badge logo for "APAK.unit", a new product in the existing Apak family. APAK.unit is software for individual product traceability and mandatory product marking, inventory and warehouse locations, with synchronization to enterprise accounting and online marketplaces. The dominant message is identifying and verifying a specific physical product by its marking code.
Reference image 1 (ApakID) defines the exact familiar mascot: cute glossy white robot, rounded helmet, dark faceplate, two happy curved luminous eyes, round ear discs, rounded white hands, clean dark outlines.
Reference image 2 (Apak.Hosting) defines the family composition: tall rounded shield with domed top and soft rounded bottom point, thick colored exterior rim, white inset border, dark opaque interior, large robot in the upper two thirds, a broad orbital swoosh and bold centered white wordmark, with one compact thematic icon below the wordmark.
Reference image 3 (APAK.notifications) confirms this same robot character and illustration style. Build a new sibling, not a radio or hosting logo.

Main scene: the robot is scanning the marking label on ONE large parcel / product carton that it holds in its left hand. In its right hand the robot holds a clearly recognizable compact pistol-grip BARCODE SCANNER aimed at the parcel. The scanner is friendly warehouse equipment with a wide rounded rectangular scan head and short ergonomic handle, NOT a weapon and not a walkie-talkie. Keep the scanner and carton large, simple and readable. The parcel is white/light warm gray with broad coral-red edge panels, tape seam, and a single large square white marking label on its front. On the label show a stylized dark Data Matrix-like square mosaic with two solid adjacent border sides and simple block modules, not three QR finder eyes. This is only an illustrative nonfunctional code; no actual product data or tiny lettering. A short restrained coral scan line and one clean checkmark next to the label convey verification. Avoid any laser glow outside the badge.
Keep the familiar robot's head large and expressive. Balanced front-facing three-quarter pose, cheerful and competent, lightly cradling the product while scanning it. No human hands. No background scenes.

Distinct new product color identity: CORAL RED / VERMILION red, approximately #F04438 primary and #FF8177 highlights, white robot, pale cool gray shading, deep charcoal with a warm reddish undertone #24191E inside the shield. Keep the accent visibly red, not golden yellow, orange, magenta/raspberry, purple, green, or blue. Smooth polished vector-like illustration with restrained shading, few clean flat areas and crisp outlines. No highly textured rendering.
Use the characteristic broad coral orbital swoosh under the robot as a clean curved arrow with a subtle opposing arrowhead to suggest bidirectional synchronization; it should still read as the familiar family ribbon.
Below the wordmark, add ONE small clean warehouse-storage pictogram: a simple shelf holding two cartons with a little location marker. Keep it subordinate and centered. No marketplace logos, no 1C logo, no official certification logo, no extra floating network icons.

The only text must read EXACTLY "APAK.unit": uppercase A P A K, a period, lowercase u n i t. One bold clean white sans-serif line in the lower-middle, wide and clearly readable. Exact spelling and case. Do not write Apak.Unit, MARK, STOCK or other text. No slogan, no labels.
Maintain the same recognizable shield proportions and family composition, with comfortable 4 percent transparent padding on every edge, no cropping.
Output ONE isolated finished logo with a genuinely transparent exterior alpha. Only OUTSIDE the shield is transparent. The entire shield interior and all robot, product and text shapes are opaque. Crisp clean closed outer border. No exterior backdrop, no checkerboard, no white rectangular background, no cast shadow, no fuzzy halo or detached particles.
```

### Подготовка прозрачного фона

Для окончательной PNG-версии выполнена отдельная очистка внешнего прозрачного контура встроенным генератором с сохранением рисунка и надписи.

```text
Use case: precise-object-edit / background-extraction.
Image 1 is the exact approved APAK.unit logo. DO NOT redesign, redraw, rearrange, or change any content. Preserve the robot, scanner, carton, marking mosaic, arrows, warehouse shelves, colors, lettering "APAK.unit", shield shape and composition exactly.
The requested edit is exclusively professional transparency cleanup. Make the whole continuous SHIELD INTERIOR completely opaque alpha 255, including dark regions, all white lettering, robot, parcel, borders and colors. Outside the actual closed coral-red shield border make the background fully transparent alpha 0. Remove ALL isolated colored flecks, tiny stray pixels, detached dust, noisy fringe and faint haze lying OUTSIDE the closed shield outline, including the specks below and to the sides. The boundary should be a smooth crisp antialiased edge with only a narrow 1-pixel antialias transition; no semitransparency across the interior.
Keep 1254x1254 square framing and existing padding, no cropping or changes in geometry. No new shapes, no changes to text or its case, no additional border or cast shadow. Absolutely no checkerboard or solid background. Output the cleaned finished RGBA PNG; only the outer area should be transparent.
```

### Векторный экспорт и фавикон

Полный PNG имеет размер 1254 × 1254 px, RGBA и сохранён без последующих растровых правок. SVG получен VTracer 0.6.15 по общим параметрам раздела «Векторный экспорт»: 202 контура, 2 фильтра `feGaussianBlur` для свечения глаз, `viewBox="0 0 1254 1254"`. Вектор не содержит встроенных растров, шрифтов и внешних ресурсов. Свечение глаз сглажено средствами SVG, остальные градиенты частично упрощены до цветовых областей. PNG и SVG проверены на светлом и тёмном фоне.

Фавикон создан отдельно по исходной композиции логотипа: голова робота и крупная коробка с галочкой. В нём нет надписи, кода маркировки, сканера, ленты и стеллажей. SVG содержит 15 контуров; PNG 16, 32, 48, 180, 192 и 512 px отрендерены из него. ICO включает варианты 16, 32 и 48 px. Точное задание сохранено в [FAVICON_PROMPTS.json](FAVICON_PROMPTS.json).
