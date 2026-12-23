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


