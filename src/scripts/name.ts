// The easter egg: a click on the name swaps its letters around, into the title this site had in 2014.
// The animation loads when a pointer or the keyboard first reaches the name, so the page opens without it.
const button = document.querySelector<HTMLButtonElement>('.anagram button')!;
const load = () => import('./swap');

button.addEventListener('pointerenter', load, { once: true });
button.addEventListener('focus', load, { once: true });
button.addEventListener('click', async () => (await load()).swap(button));
