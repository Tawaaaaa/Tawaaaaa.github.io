/*
  Block illustrations. Each cell is [column, row, shape, colour].
  Colours 1 to 4 are CSS variables, so a drawing suits whichever tile it lands on.
*/

const SHAPES = {
  square: (x, y, c) => `<rect x="${x}" y="${y}" width="100" height="100" fill="${c}" stroke="${c}"/>`,
  circle: (x, y, c) => `<circle cx="${x + 50}" cy="${y + 50}" r="50" fill="${c}"/>`,
  dot: (x, y, c) => `<circle cx="${x + 50}" cy="${y + 50}" r="22" fill="${c}"/>`,
  rows: (x, y, c) => [0, 20, 40, 60, 80].map(i => `<rect x="${x}" y="${y + i}" width="100" height="10" fill="${c}"/>`).join(''),
  bars: (x, y, c) => [0, 20, 40, 60, 80].map(i => `<rect x="${x + i}" y="${y}" width="10" height="100" fill="${c}"/>`).join(''),
  topRight: (x, y, c) => `<path d="M${x} ${y + 100}V${y}A100 100 0 0 1 ${x + 100} ${y + 100}Z" fill="${c}" stroke="${c}"/>`,
  bottomLeft: (x, y, c) => `<path d="M${x + 100} ${y}V${y + 100}A100 100 0 0 1 ${x} ${y}Z" fill="${c}" stroke="${c}"/>`,
  topLeft: (x, y, c) => `<path d="M${x + 100} ${y + 100}H${x}A100 100 0 0 1 ${x + 100} ${y}Z" fill="${c}" stroke="${c}"/>`,
  bottomRight: (x, y, c) => `<path d="M${x} ${y}H${x + 100}A100 100 0 0 1 ${x} ${y + 100}Z" fill="${c}" stroke="${c}"/>`,
  dome: (x, y, c) => `<path d="M${x} ${y + 100}A50 50 0 0 1 ${x + 100} ${y + 100}Z" fill="${c}"/>`,
  peak: (x, y, c) => `<path d="M${x} ${y + 100}L${x + 50} ${y}L${x + 100} ${y + 100}Z" fill="${c}"/>`
};

const DRAWINGS = {
  plane: { size: [6, 3], label: 'A plane climbing over cloud', cells: [
    [0, 2, 'dome', 1], [1, 2, 'dome', 2], [2, 2, 'rows', 4], [3, 2, 'square', 3], [4, 2, 'square', 3], [5, 2, 'topRight', 3],
    [2, 1, 'peak', 1], [3, 1, 'square', 1], [4, 1, 'square', 1], [5, 1, 'topRight', 1], [3, 0, 'topRight', 2],
    [0, 0, 'dot', 1], [1, 1, 'dot', 2], [4, 0, 'dot', 1], [5, 0, 'circle', 2], [0, 1, 'rows', 4]] },
  hospital: { size: [6, 3], label: 'Two hospitals with supplies moving between them', cells: [
    [0, 1, 'square', 1], [0, 1, 'dot', 3], [1, 1, 'topRight', 1], [0, 2, 'square', 1], [1, 2, 'bars', 2],
    [2, 2, 'dot', 2], [3, 2, 'dot', 1], [2, 1, 'dot', 3], [3, 0, 'circle', 4],
    [4, 0, 'topLeft', 2], [5, 0, 'square', 2], [4, 1, 'rows', 1], [5, 1, 'square', 1], [5, 1, 'circle', 3], [5, 1, 'dot', 2],
    [4, 2, 'square', 1], [5, 2, 'square', 2], [5, 2, 'dome', 3]] },
  controller: { size: [6, 2], label: 'A game controller', cells: [
    [0, 0, 'topLeft', 1], [0, 1, 'bottomLeft', 1], [1, 0, 'square', 1], [1, 1, 'square', 2], [2, 0, 'square', 2], [2, 1, 'square', 1],
    [3, 0, 'circle', 3], [3, 1, 'square', 1], [4, 0, 'square', 1], [4, 1, 'circle', 3], [5, 0, 'topRight', 1], [5, 1, 'bottomRight', 1]] },
  plate: { size: [3, 2], label: 'A plate and a fork', cells: [
    [0, 0, 'topLeft', 1], [1, 0, 'topRight', 1], [0, 1, 'bottomLeft', 1], [1, 1, 'bottomRight', 1], [2, 0, 'bars', 2], [2, 1, 'square', 2]] },
  tower: { size: [4, 4], label: 'A monitor beside a computer tower with two fans', cells: [
    [0, 0, 'dot', 3], [1, 0, 'dot', 2], [0, 1, 'square', 2], [1, 1, 'square', 2], [0, 2, 'square', 2], [1, 2, 'square', 2],
    [0, 1, 'rows', 3], [1, 2, 'peak', 3], [0, 3, 'topLeft', 1], [1, 3, 'topRight', 1],
    [2, 0, 'square', 1], [2, 0, 'dot', 2], [2, 1, 'square', 1], [2, 1, 'circle', 3], [2, 1, 'dot', 1],
    [2, 2, 'square', 1], [2, 2, 'circle', 3], [2, 2, 'dot', 1], [2, 3, 'square', 1], [2, 3, 'rows', 2],
    [3, 0, 'topRight', 1], [3, 1, 'square', 1], [3, 2, 'square', 1], [3, 3, 'square', 1]] },
  chart: { size: [6, 3], label: 'A rising bar chart', cells: [
    [0, 2, 'square', 4], [1, 2, 'rows', 1], [2, 2, 'square', 2], [3, 2, 'square', 1], [4, 2, 'square', 2], [5, 2, 'square', 1],
    [2, 1, 'dome', 2], [3, 1, 'topLeft', 1], [4, 1, 'bars', 2], [5, 1, 'square', 1], [5, 0, 'circle', 2], [0, 0, 'dot', 1]] },
  chat: { size: [6, 2], label: 'Two speech bubbles', cells: [
    [0, 0, 'topLeft', 1], [1, 0, 'square', 1], [2, 0, 'bottomRight', 1], [0, 1, 'peak', 1], [3, 1, 'bottomLeft', 2],
    [4, 1, 'square', 2], [5, 1, 'square', 2], [5, 0, 'topRight', 2], [4, 0, 'dot', 2], [2, 1, 'dot', 1]] },
  database: { size: [3, 3], label: 'Stacked records', cells: [
    [0, 0, 'dome', 2], [1, 0, 'dome', 2], [2, 0, 'dome', 1], [0, 1, 'rows', 1], [1, 1, 'rows', 1], [2, 1, 'square', 2],
    [0, 2, 'square', 1], [1, 2, 'square', 1], [2, 2, 'rows', 1]] }
};

function drawing(name) {
  const d = DRAWINGS[name] || DRAWINGS.chart;
  const [w, h] = d.size;
  const cells = d.cells.map(([x, y, shape, colour]) => SHAPES[shape](x * 100, y * 100, `var(--art-${colour})`)).join('');
  return `<svg class="art" viewBox="0 0 ${w * 100} ${h * 100}" role="img" aria-label="${d.label}, built from blocks">${cells}</svg>`;
}

function icon(shape, colour) {
  return `<svg class="icon" viewBox="0 0 100 100" aria-hidden="true">${SHAPES[shape](0, 0, colour)}</svg>`;
}
