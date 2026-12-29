/** All orders of 1 to n, by swapping neighbors: Steinhaus–Johnson–Trotter, or plain changes. */
export function plainChanges(n: number) {
  let rows: number[][] = [[1]];
  for (let k = 2; k <= n; k++) {
    rows = rows.flatMap((row, i) =>
      Array.from({ length: k }, (_, j) => (i % 2 ? j : k - 1 - j)).map((at) => [...row.slice(0, at), k, ...row.slice(at)]),
    );
  }
  return rows;
}
