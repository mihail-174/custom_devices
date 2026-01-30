# Custom Devices  v1.0.0

[Перейти на сайт](https://mihail174.ru/docs/developments/custom_devices)

## Основные возможности
1. __Переопределение списка диапазонов.__

   Через new CustomDevices();


2. __Добавляет специальные классы к тегу "body".__

   Пример: js-device-mobile, js-device-tablet, js-device-desktop

## Как юзать

По умолчанию:

      new CustomDevices();

Свой диапазон разрешений:

      new CustomDevices([
         {
            name: 'mobile',
            value: 767
         },
         {
            name: 'tablet',
            value: 1023
         },
         {
            name: 'desktop',
            value: 1920
         },
      ]);

    