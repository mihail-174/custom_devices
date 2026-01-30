/**
 *
 * Custom Devices
 * Для отслеживания текущего размера экрана устройства и добавления соответствующих CSS-классов на элемент <body>
 *
 * @author      Mihail Pridannikov
 * @copyright   2023-2026, Mihail Pridannikov
 * @license MIT
 * @version     1.0.0
 * @release     2023
 * @link        https://github.com/mihail-174/custom_devices
 *
 */

const CustomDevices = function(settings) {
    const SETTINGS = [
        {
            name: 'mobile-xsm',
            value: 479,
        },
        {
            name: 'mobile-sm',
            value: 539,
        },
        {
            name: 'mobile-md',
            value: 639,
        },
        {
            name: 'mobile',
            value: 767,
        },
        {
            name: 'tablet',
            value: 1023,
        },
        {
            name: 'laptop',
            value: 1279,
        },
        {
            name: 'desktop',
            value: 1599,
        },
        {
            name: 'desktop-lg',
            value: 1920,
        },
    ]
    let data = (typeof settings === 'undefined' || !settings.length) ? SETTINGS : settings;
    this.init = function () {
        data.map((item, index) => {
            let prev = this.getPrevBreakpoint(index),
                current = this.getCurrentBreakpoint(item, index);
            // console.log(`${prev+1} — ${current}`)
            if (document.body.offsetWidth > prev && (current > 0 ? document.body.offsetWidth <= current : prev)) {
                this.addingClass(item);
            }
        })
        window.addEventListener('resize', e => {
            this.handlerResizeWindow();
        }, true);
    }
    this.handlerResizeWindow = function () {
        this.removingClass();
        data.map((item, index) => {
            let prev = this.getPrevBreakpoint(index),
                current = this.getCurrentBreakpoint(item, index);
            if (document.body.offsetWidth > prev && (current > 0 ? document.body.offsetWidth <= current : prev)) {
                this.addingClass(item);
            }
        })
    }
    this.addingClass = function (item) {
        document.body.classList.add(`js-device-${item.name}`);
    }
    this.removingClass = function () {
        document.body.classList.remove(...[...document.body.classList].filter(n => n.startsWith('js-device-')));
    }
    this.getPrevBreakpoint = function (index) {
        return index === 0 ? 0 : SETTINGS[index-1].value;
    }
    this.getCurrentBreakpoint = function (item, index) {
        return (index === SETTINGS.length-1) ? 0 : item.value;
    }
    this.init();
}