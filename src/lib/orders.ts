/**
 * Where a word stands among all the orders of its letters, sorted, and how many there are. The numbers match
 * Domain.of(letters).arrange(n) in Java Combinatorics: rank(...) counts from 0, and longSize().
 */
export function rank(word: string) {
  const letters = new Map<string, bigint>();
  for (const letter of [...word].sort()) letters.set(letter, (letters.get(letter) ?? 0n) + 1n);
  const factorial = (n: bigint): bigint => (n < 2n ? 1n : n * factorial(n - 1n));
  const orders = () => {
    let left = 0n, same = 1n;
    for (const count of letters.values()) { left += count; same *= factorial(count); }
    return factorial(left) / same;
  };
  const count = orders();
  let before = 0n;
  for (const letter of word) {
    for (const [smaller, n] of letters) {
      if (smaller >= letter || !n) continue;
      letters.set(smaller, n - 1n);
      before += orders();
      letters.set(smaller, n);
    }
    letters.set(letter, letters.get(letter)! - 1n);
  }
  return { rank: before, count };
}
