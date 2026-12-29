import { animate, stagger } from 'motion';
import { strands } from '../lib/strands';
import { title } from '../lib/title';

/** The middle of a letter's place in a line of `count`, in hundredths of the line's width. */
const place = (i: number, count: number) => ((i + 0.5) / count) * 100;

/** How each letter of the name gets to its place in the title. */
export const paths = (name: string) =>
  strands(name, title).map(({ from, to, char }) => {
    const distance = place(to, title.length) - place(from, name.length);
    // Letters that go right pass over the ones that go left.
    const height = Math.min(6.4, 1.4 + Math.abs(distance) * 0.13) * (distance > 0 ? -1 : 1);
    return { from, char, distance, height, size: name.length / title.length };
  });

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Where a letter is: 0 in the name, 1 in the title, and a little past either when it bounces. `turn` is the change to or from a capital. */
export const at = ({ distance, height, size }: ReturnType<typeof paths>[number], progress: number) => ({
  x: distance * progress,
  y: height * Math.sin(Math.PI * clamp(progress)),
  scale: 1 + (size - 1) * progress,
  turn: clamp((progress - 0.35) / 0.3),
});

function prepare(button: HTMLElement) {
  const add = (parent: HTMLElement, char: string, className: string) => {
    const element = document.createElement('span');
    element.setAttribute('aria-hidden', 'true');
    element.className = className;
    element.textContent = char;
    parent.append(element);
    return element;
  };
  const name = button.getAttribute('aria-label')!;
  const spans = [...button.children] as HTMLElement[];
  const letters = paths(name).map((path) => {
    const span = spans[path.from];
    const before = span.textContent!;
    let faces: HTMLElement[] = [];
    if (before !== path.char) {
      span.textContent = '';
      faces = [add(span, before, 'face'), add(span, path.char, 'face')];
    }
    const draw = (progress: number) => {
      // cqw is a hundredth of the title's width, so a swapped title still fits after the window changes size.
      const { x, y, scale, turn } = at(path, progress);
      span.style.transform = progress ? `translate(${x}cqw, ${y}cqw) scale(${scale})` : '';
      faces.forEach((face, i) => {
        const shown = i ? turn : 1 - turn;
        face.style.opacity = String(shown);
        face.style.transform = `scaleX(${shown})`;
      });
    };
    draw(0);
    return { draw, progress: 0, order: path.from / name.length, travel: Math.abs(path.distance) / 100 };
  });
  // The full stop and the apostrophe, which the name doesn't have, drop in at the end.
  const marks = [...title].flatMap((char, i) => {
    if (/[a-z ]/i.test(char)) return [];
    const mark = add(button, char, 'mark');
    mark.style.left = `${place(i, title.length)}cqw`;
    const draw = (progress: number) => {
      mark.style.opacity = String(clamp(progress * 2));
      mark.style.transform = `translateY(${(progress - 1) * 4}cqw)`;
    };
    draw(0);
    return [{ draw, progress: 0, order: i / title.length }];
  });
  return { name, letters, marks, swapped: false, turn: 0, stop: [] as (() => void)[], ...prepareFeatured(button) };
}

/** The old title has featured projects of its own, which wait in a template. */
function prepareFeatured(button: HTMLElement) {
  const main = document.querySelector<HTMLElement>('.featured')!;
  const other = document.createElement('div');
  other.className = 'featured';
  other.hidden = true;
  other.append(document.querySelector<HTMLTemplateElement>('#other')!.content.cloneNode(true));
  main.after(other);
  // A link further down can lead to a featured project that is out of sight. The name swaps back for it.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest('a[href^="#"]');
    const target = link && document.getElementById(link.getAttribute('href')!.slice(1));
    if (!target || !main.hidden || !main.contains(target)) return;
    show(main, other);
    swap(button);
  }, true);
  return { main, other };
}

function show(next: HTMLElement, last: HTMLElement) {
  next.hidden = false;
  last.hidden = true;
}

let state: ReturnType<typeof prepare> | undefined;

export function swap(button: HTMLElement) {
  state ??= prepare(button);
  const { name, letters, marks, main, other } = state;
  const swapped = (state.swapped = !state.swapped);
  const turn = (state.turn += 1);
  const target = swapped ? 1 : 0;
  button.setAttribute('aria-label', swapped ? title : name);
  state.stop.forEach((stop) => stop());
  state.stop = [];

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = (part: { draw: (progress: number) => void; progress: number }, options: object) => {
    const draw = (progress: number) => part.draw((part.progress = progress));
    if (still) return draw(target);
    const animation = animate(part.progress, target, { ...options, onUpdate: draw });
    state!.stop.push(() => animation.stop());
  };
  for (const letter of letters) {
    const delay = (swapped ? letter.order : 1 - letter.order) * 0.45;
    move(letter, { type: 'spring', bounce: 0.16, visualDuration: 0.6 + letter.travel * 0.5, delay });
  }
  for (const mark of marks) {
    move(mark, swapped ? { type: 'spring', bounce: 0.5, visualDuration: 0.3, delay: 1.15 + mark.order * 0.3 } : { duration: 0.15 });
  }

  // The projects change as the letters land.
  const [next, last] = swapped ? [other, main] : [main, other];
  if (still) return show(next, last);
  const leave = animate(last, { opacity: 0 }, { duration: 0.25, delay: 0.85 });
  state.stop.push(() => {
    leave.stop();
    last.style.opacity = next.style.opacity = '';
  });
  leave.then(() => {
    if (state!.turn !== turn || !next.hidden) return;
    show(next, last);
    last.style.opacity = '';
    const enter = animate(next, { opacity: [0, 1] }, { duration: 0.35 });
    const rise = animate([...next.children], { y: [36, 0] }, { type: 'spring', bounce: 0.15, visualDuration: 0.5, delay: stagger(0.08) });
    state!.stop.push(() => { enter.complete(); rise.complete(); });
  });
}
