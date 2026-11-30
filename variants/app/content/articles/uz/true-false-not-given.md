Bu turdagi topshiriqlarda xatolarning ko‘pi so‘z boyligidan emas, bitta chalkashlikdan kelib chiqadi: **False** bilan **Not Given**. Ularni qanday farqlashni ko‘rib chiqamiz.

## Har bir javob nimani anglatadi

- **TRUE** — matn da’vo bilan bir xil narsani aytadi (boshqa so‘zlar bilan).
- **FALSE** — matn **teskarisini** aytadi yoki da’voni to‘g‘ridan-to‘g‘ri inkor etadi.
- **NOT GIVEN** — matnda da’voni tasdiqlash yoki rad etish uchun ma’lumot yo‘q.

## Bitta savolli test

O‘zingizdan so‘rang: **«Matnga tayanib, bu da’voni tuzata olamanmi?»**

- Tuzata olsam, demak matn unga zid: **FALSE**.
- Tuzata olmasam, chunki matn bu haqda hech narsa demaydi: **NOT GIVEN**.

## Misol

Matn: *The workshop produces paper in limited quantities, mostly for artists and restorers.*

| Da’vo | Javob | Nima uchun |
| --- | --- | --- |
| The workshop makes only small amounts of paper. | TRUE | *limited quantities* = *small amounts* |
| The workshop produces paper on a large scale. | FALSE | matn buning aksini aytadi |
| The workshop sells most of its paper abroad. | NOT GIVEN | chet elga sotish haqida hech narsa aytilmagan |

## Algoritm

1. Da’voni o‘qing va kalit so‘zlarning tagiga chizing, ayniqsa **cheklovchi so‘zlar**: *all, only, always, never, most, first*.
2. Matndan kerakli joyni toping. Javoblar **tartib bilan** keladi, shuning uchun orqaga qaytmang.
3. So‘zlarni emas, ma’noni solishtiring. So‘zlarning mos kelishi hali TRUE degani emas.
4. Bitta savolli testni qo‘llang.

## Tuzoqlar

- **Cheklovchi so‘zlar.** Matndagi *Some scientists believe…* va da’vodagi *Scientists believe…* bir xil narsa emas.
- **O‘z bilimingiz.** Hayotda boshqacha ekanini bilsangiz ham, faqat matn bo‘yicha javob bering.
- **Taqqoslashlar.** Da’voda *more / better / cheaper than* bo‘lsa-yu, matn bu narsalarni taqqoslamasa, javob NOT GIVEN.
- **Uzoq qidirish.** Ikki daqiqada ma’lumotni topa olmasangiz, ehtimol u yo‘q. NOT GIVEN ni belgilab, davom eting.

> Yes / No / Not Given topshiriqlarida mantiq bir xil, faqat u yerda faktlar emas, muallifning fikri haqida gap boradi.

Amalda mustahkamlang: [Reading mock-testining](test.html#reading-demo-1) birinchi oltita savoli aynan shu turda.
