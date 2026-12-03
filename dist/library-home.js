function showLibraryPage(library) {
 $('#frontispiece').hidden = library;
 $('#library').hidden = !library;
 $('[data-home]').classList.toggle('active', !library);
 window.scrollTo(0, 0);
}
function openHome() {
 document.querySelectorAll('[data-view]').forEach(button => button.classList.remove('active'));
 showLibraryPage(false);
 renderFeature();
}
function featuredStory() {
 return stories.find(story => state.runs[story.id]) || stories[0];
}
function renderFeature() {
 const story = featuredStory();
 ReaderViews.feature($('#frontispiece'), story, state.runs[story.id], imageUrl(story), () => $('[data-view="all"]').click());
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 const story = featuredStory();
 const run = state.runs[story.id];
 info('');
 const box = $('#info-content');
 ReaderViews.profile(box, user, state, story, () => {
   $('#info').close();
   if (run) play(story.id);
   else { openHome(); $('.feature-action').click(); }
 });
 box.append(status || 'Прогресс сохраняется в этом браузере.');
}
$('[data-home]').onclick = openHome;
$('.logo').onclick = event => { event.preventDefault(); openHome(); };
$('#profile').onclick = () => showReaderProfile();

// A second, optically warped view of the tab artwork is clipped by the moving lens.
function installTabLens(bar, tabs) {
 const lens = document.createElement('div');
 lens.className = 'tab-lens';
 lens.setAttribute('aria-hidden', 'true');
 const strip = document.createElement('div');
 strip.className = 'lens-strip';
 for (const tab of tabs) {
   const face = document.createElement('span');
   face.className = 'lens-label';
   face.append(tab.querySelector('svg').cloneNode(true));
   face.append(Array.from(tab.childNodes).filter(node => node.nodeType === Node.TEXT_NODE)
     .map(node => node.textContent).join('').trim());
   strip.append(face);
   const original = document.createElement('span');
   original.className = 'tab-label';
   original.append(...tab.childNodes);
   tab.append(original);
   tab.style.setProperty('--tab-index', String(tabs.indexOf(tab)));
 }
 const optics = document.createElement('div');
 optics.className = 'lens-optics';
 optics.append(strip);
 lens.append(optics);
 bar.append(lens);
 // Normals of a rounded capsule bend the image most strongly at the rim.
 const map = document.createElement('canvas');
 const context = map.getContext('2d');
 function updateMap() {
   const w = map.width = Math.max(1, lens.clientWidth);
   const h = map.height = Math.max(1, lens.clientHeight);
   const pixels = context.createImageData(w, h);
   const radius = h / 2;
   for (let y = 0; y < h; y++) {
     for (let x = 0; x < w; x++) {
       const dx = x - Math.max(radius, Math.min(w - radius, x));
       const dy = y - radius;
       const distance = Math.hypot(dx, dy);
       const bend = Math.pow(Math.min(1, distance / radius), 2) / Math.max(1, distance);
       const i = (y * w + x) * 4;
       pixels.data[i] = 128 - 115 * dx * bend;
       pixels.data[i + 1] = 128 - 115 * dy * bend;
       pixels.data[i + 3] = 255;
     }
   }
   context.putImageData(pixels, 0, 0);
   image.setAttribute('href', map.toDataURL());
 }
 const ns = 'http://www.w3.org/2000/svg';
 const defs = document.createElementNS(ns, 'svg');
 defs.setAttribute('width','0');
 defs.setAttribute('height','0');
 defs.style.position = 'absolute';
 defs.innerHTML = '<filter id="tab-refraction" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage preserveAspectRatio="none" result="normals"/><feDisplacementMap in="SourceGraphic" in2="normals" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter>';
 const image = defs.querySelector('feImage');
 lens.append(defs);
 updateMap();
 new ResizeObserver(updateMap).observe(lens);
 return lens;
}
// Capture on the pressed tab so a stationary touch keeps its native click.
function enableTabScrubbing(bar) {
 const tabs = Array.from(bar.querySelectorAll('.nav'));
 const lens = installTabLens(bar, tabs);
 let gesture = null;
 let suppressClick = false;
 function dragPosition(x) {
   const offset = (x - gesture.x) / gesture.width;
   return Math.max(0, Math.min(tabs.length - 1, gesture.start + offset));
 }
 function reset() {
   gesture = null;
   bar.classList.remove('scrubbing','holding');
   bar.style.removeProperty('--scrub-offset');
 }
 bar.addEventListener('pointerdown', event => {
   if (!event.isPrimary || event.button !== 0) return;
   suppressClick = false;
   const tab = event.target.closest('.nav');
   if (!tab) return;
   const width = tab.getBoundingClientRect().width;
   const transform = getComputedStyle(lens).transform;
   const start = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41 / width;
   gesture = {id:event.pointerId, x:event.clientX, width, start, dragging:false};
   tab.setPointerCapture(event.pointerId);
   bar.classList.add('holding');
 });
 bar.addEventListener('pointermove', event => {
   if (event.pointerId !== gesture?.id) return;
   if (!gesture.dragging) {
     if (Math.abs(event.clientX - gesture.x) < 3) return;
     gesture.dragging = true;
     bar.classList.add('scrubbing');
   }
   bar.style.setProperty('--scrub-offset', String(dragPosition(event.clientX)));
 });
 bar.addEventListener('pointerup', event => {
   if (event.pointerId !== gesture?.id) return;
   const dragging = gesture.dragging || Math.abs(event.clientX - gesture.x) >= 3;
   const destination = Math.round(dragPosition(event.clientX));
   reset();
   if (dragging) {
     suppressClick = true;
     tabs[destination].click();
   }
 });
 bar.addEventListener('click', event => {
   if (suppressClick && event.isTrusted && event.detail) {
     event.preventDefault();
     event.stopImmediatePropagation();
     suppressClick = false;
   }
 }, true);
 for (const type of ['pointercancel','lostpointercapture']) {
   bar.addEventListener(type, event => {
     if (event.pointerId === gesture?.id) reset();
   });
 }
}
enableTabScrubbing($('.library-tabs'));
