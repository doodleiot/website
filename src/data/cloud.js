// Column, row, and whether the cube carries an eye.
// The shape follows the company cloud: two humps, a wider face, side nubs.
export const CLOUD_CELLS = [
  [2, 0],
  [3, 0],
  [5, 0],
  [6, 0],
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  [5, 1],
  [6, 1],
  [0, 2],
  [1, 2],
  [2, 2, true],
  [3, 2],
  [4, 2],
  [5, 2, true],
  [6, 2],
  [7, 2],
  [1, 3],
  [2, 3],
  [3, 3],
  [4, 3],
  [5, 3],
  [6, 3],
]

export const CLOUD_ORDER = [...CLOUD_CELLS].sort((a, b) => a[1] - b[1] || a[0] - b[0])
