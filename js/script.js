// ==================================
// JOURNAL SVG DRAW OBSERVER
// ==================================

const journalSvg = document.querySelector(
    ".journal-section .svg-draw"
);

if (journalSvg) {

    const journalObserver = new IntersectionObserver(

        ([entry]) => {

            journalSvg.classList.toggle(
                "is-visible",
                entry.isIntersecting
            );

        },

        {
            threshold: 0,

            // 縮小上下監聽範圍
            rootMargin: "-40% 0px -15% 0px"
        }

    );

    journalObserver.observe(journalSvg);
}