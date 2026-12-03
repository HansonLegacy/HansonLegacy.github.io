// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    const carousel = document.getElementById('go-carousel');
    const controls = carousel?.querySelector('.go-carousel-controls');
    if (!controls || typeof $.fn.carousel !== 'function') {
        return;
    }

    const playback = controls.querySelector('[data-go-carousel-playback]');
    const count = controls.querySelector('[data-go-carousel-count]');
    const slides = document.getElementById('go-carousel-slides');
    const items = Array.from(slides.querySelectorAll('.carousel-item'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const $carousel = $(carousel).carousel({ interval: 4500, wrap: true });
    let playing = false;

    function updateStack(index) {
        const previous = (index + items.length - 1) % items.length;
        const next = (index + 1) % items.length;
        items.forEach((item, itemIndex) => {
            item.classList.toggle('go-carousel-previous', itemIndex === previous);
            item.classList.toggle('go-carousel-next', itemIndex === next);
            item.setAttribute('aria-hidden', String(itemIndex !== index));
        });
        count.textContent = `${index + 1} / ${items.length}`;
    }

    function setPlaying(enabled) {
        playing = enabled;
        const action = playing ? 'Pause' : 'Play';
        playback.textContent = action;
        playback.setAttribute('aria-label', `${action} Go photo rotation`);
        slides.setAttribute('aria-live', playing ? 'off' : 'polite');
        $carousel.carousel(playing ? 'cycle' : 'pause');
    }

    playback.addEventListener('click', () => setPlaying(!playing));
    carousel.addEventListener('focusin', (event) => {
        if (playing && event.target.matches(':focus-visible')) {
            setPlaying(false);
        }
    });
    reducedMotion.addEventListener('change', (event) => {
        if (event.matches) {
            setPlaying(false);
        }
    });

    $carousel.on('slid.bs.carousel', (event) => updateStack(event.to));
    updateStack(0);
    carousel.classList.add('go-carousel-ready');
    setPlaying(!reducedMotion.matches);
    controls.hidden = false;
});

$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
                element.css('min-height', '0');
            } else if (element.is('div')) {
                // set the style to background-size: cover;
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid').masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });
})
