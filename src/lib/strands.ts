/** Which letter of `to` each letter of `from` becomes. Both must have the same letters: one is an anagram of the other. */
export function strands(from: string, to: string) {
  const letters = (text: string) => [...text].map((char, at) => ({ char, at })).filter(({ char }) => /[a-z]/i.test(char));
  const target = letters(to);
  const pairs = letters(from).map(({ at, char }) => {
    const i = target.findIndex((letter) => letter.char.toLowerCase() === char.toLowerCase());
    if (i < 0) throw new Error(`"${from}" and "${to}" don't have the same letters`);
    const [found] = target.splice(i, 1);
    return { from: at, to: found.at, char: found.char };
  });
  if (target.length) throw new Error(`"${from}" and "${to}" don't have the same letters`);
  return pairs;
}
