// console.clear();

const elAction = document.querySelector(".action-button");
const elActionStatic = elAction.querySelector(".static");
const elActionFixed = elAction.querySelector(".fixed");

function trackScrollPosition(el, onChange) {
  var observer = new IntersectionObserver(
    function (entries) {
      let scrollPosition = 1; // bottom
      if (entries[0].intersectionRatio === 1) {
        scrollPosition = 0; // in the viewport
      } else if (entries[0].boundingClientRect.y < 0) {
        scrollPosition = -1; // off the top of the viewport
      }

      onChange(scrollPosition, entries[0]);
    },
    {
      threshold: 1
    }
  );

  observer.observe(el);
  return observer;
}

let firstCheck = true;
trackScrollPosition(elAction, (scrollPosition) => {
  if (scrollPosition === 1 || firstCheck) {
    firstCheck = false;
    return;
  }

  const [firstEl, lastEl] =
    scrollPosition === -1
      ? [elActionStatic, elActionFixed]
      : [elActionFixed, elActionStatic];

  flip(
    () => {
      elAction.dataset.scrollPosition = scrollPosition;
    },
    firstEl,
    () => lastEl
  );
});

// FLIP stuff!!!!

function getRect(el) {
  return el.getBoundingClientRect();
}

/**
 * FLIP
 * F = First
 * L = Last
 * I = Invert
 * P = Play
 */
function flip(doSomething, firstEl, getLastEl = () => firstEl) {
  // First
  const firstRect = getRect(firstEl);

  requestAnimationFrame(() => {
    // (something that changes layout)
    doSomething();

    // Last
    let lastEl = getLastEl();
    const lastRect = getRect(lastEl);

    // Invert
    const dx = lastRect.x - firstRect.x;
    const dy = lastRect.y - firstRect.y;
    const dw = lastRect.width / firstRect.width;
    const dh = lastRect.height / firstRect.height;

    // (so CSS knows it's being flipped)
    // data-flipping="true"
    lastEl.dataset.flipping = true;

    lastEl.style.setProperty("--dx", dx);
    lastEl.style.setProperty("--dy", dy);
    lastEl.style.setProperty("--dw", dw);
    lastEl.style.setProperty("--dh", dh);

    // Play
    // setTimeout(() => {
    //   delete lastEl.dataset.flipping;
    // }, 1000);
    requestAnimationFrame(() => {
      delete lastEl.dataset.flipping;
    });
  });
}