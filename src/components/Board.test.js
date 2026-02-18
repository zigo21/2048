import { moveBoard, isMovePossible } from './Board.js';

test('merge tile pairs up correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2]
  ];

  const expected = [
    [4, 4, 4, 4],
    [4, 4, 4, 4],
    [null, null, null, null],
    [null, null, null, null]
  ];

  const result = moveBoard(testBoard, 'up');

  expect(result).toEqual(expected);
})

test('merge tiles up correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [4, 4, 4, 4],
    [2, 2, 2, 2]
  ];

  const expected = [
    [2, 2, 2, 2],
    [8, 8, 8, 8],
    [2, 2, 2, 2],
    [null, null, null, null]
  ];

  const result = moveBoard(testBoard, 'up');

  expect(result).toEqual(expected);
})

test('move tiles up correctly', () => {
  const testBoard = [
    [null, null, null, null],
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [2, 2, 2, 2]
  ];

  const expected = [
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [2, 2, 2, 2],
    [null, null, null, null]
  ];

  const result = moveBoard(testBoard, 'up');

  expect(result).toEqual(expected);
})

test('merge tile pairs down correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2]
  ];

  const expected = [
    [null, null, null, null],
    [null, null, null, null],
    [4, 4, 4, 4],
    [4, 4, 4, 4],
  ];

  const result = moveBoard(testBoard, 'down');

  expect(result).toEqual(expected);
})

test('merge tiles down correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [4, 4, 4, 4],
    [2, 2, 2, 2]
  ];

  const expected = [
    [null, null, null, null],
    [2, 2, 2, 2],
    [8, 8, 8, 8],
    [2, 2, 2, 2]
  ];

  const result = moveBoard(testBoard, 'down');

  expect(result).toEqual(expected);
})

test('move tiles down correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [2, 2, 2, 2],
    [null, null, null, null]
  ];

  const expected = [
    [null, null, null, null],
    [2, 2, 2, 2],
    [4, 4, 4, 4],
    [2, 2, 2, 2]
  ];

  const result = moveBoard(testBoard, 'down');

  expect(result).toEqual(expected);
})

test('merge tile pairs right correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2]
  ];

  const expected = [
    [null, null, 4, 4],
    [null, null, 4, 4],
    [null, null, 4, 4],
    [null, null, 4, 4],
  ];

  const result = moveBoard(testBoard, 'right');

  expect(result).toEqual(expected);
})

test('merge tiles right correctly', () => {
  const testBoard = [
    [2, 4, 4, 2],
    [2, 4, 4, 2],
    [2, 4, 4, 2],
    [2, 4, 4, 2]
  ];

  const expected = [
    [null, 2, 8, 2],
    [null, 2, 8, 2],
    [null, 2, 8, 2],
    [null, 2, 8, 2]
  ];

  const result = moveBoard(testBoard, 'right');

  expect(result).toEqual(expected);
})

test('move tiles right correctly', () => {
  const testBoard = [
    [2, 4, 2, null],
    [2, 4, 2, null],
    [2, 4, 2, null],
    [2, 4, 2, null]
  ];

  const expected = [
    [null, 2, 4, 2],
    [null, 2, 4, 2],
    [null, 2, 4, 2],
    [null, 2, 4, 2],
  ];

  const result = moveBoard(testBoard, 'right');

  expect(result).toEqual(expected);
})

test('merge tile pairs left correctly', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2]
  ];

  const expected = [
    [4, 4, null, null],
    [4, 4, null, null],
    [4, 4, null, null],
    [4, 4, null, null],
  ];

  const result = moveBoard(testBoard, 'left');

  expect(result).toEqual(expected);
})

test('merge tiles left correctly', () => {
  const testBoard = [
    [2, 4, 4, 2],
    [2, 4, 4, 2],
    [2, 4, 4, 2],
    [2, 4, 4, 2]
  ];

  const expected = [
    [2, 8, 2, null],
    [2, 8, 2, null],
    [2, 8, 2, null],
    [2, 8, 2, null]
  ];

  const result = moveBoard(testBoard, 'left');

  expect(result).toEqual(expected);
})

test('move tiles left correctly', () => {
  const testBoard = [
    [null, 2, 4, 2],
    [null, 2, 4, 2],
    [null, 2, 4, 2],
    [null, 2, 4, 2],
  ];

  const expected = [
    [2, 4, 2, null],
    [2, 4, 2, null],
    [2, 4, 2, null],
    [2, 4, 2, null]
  ];

  const result = moveBoard(testBoard, 'left');

  expect(result).toEqual(expected);
})

test('game loop', () => {
  const testBoard = [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2]
  ];

  const expected_1 = [
    [null, null, 4, 4],
    [null, null, 4, 4],
    [null, null, 4, 4],
    [null, null, 4, 4],
  ];

  const expected_2 = [
    [null, null, null, null],
    [null, null, null, null],
    [null, null, 8, 8],
    [null, null, 8, 8],
  ];

  const expected_3 = [
    [null, null, null, null],
    [null, null, null, null],
    [16, null, null, null],
    [16, null, null, null],
  ];

  const expected_4 = [
    [32, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
  ];

  const move_1 = moveBoard(testBoard, 'right');
  expect(move_1).toEqual(expected_1);

  const move_2 = moveBoard(move_1, 'down');
  expect(move_2).toEqual(expected_2);

  const move_3 = moveBoard(move_2, 'left');
  expect(move_3).toEqual(expected_3);

  const move_4 = moveBoard(move_3, 'up');
  expect(move_4).toEqual(expected_4);
})

test('isMovePossible full board', () => {
  const testBoard = [
    [4, 2, 4, 2],
    [2, 8, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4]
  ];

  const result = isMovePossible(testBoard);

  expect(result).toBe(false);
})

test('isMovePossible 1 empty tile', () => {
  const testBoard = [
    [4, 2, 4, 2],
    [2, 8, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, null]
  ];

  const result = isMovePossible(testBoard);

  expect(result).toBe(true);
})

test('isMovePossible 1 matching pair column', () => {
  const testBoard = [
    [4, 2, 4, 2],
    [2, 8, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 8, 2]
  ];

  const result = isMovePossible(testBoard);

  expect(result).toBe(true);
})

test('isMovePossible full board case 2', () => {
  const testBoard = [
    [2, 4, 32, 2],
    [16, 8, 16, 128],
    [8, 32, 8, 2],
    [2, 4, 2, 8]
  ];

  const result = isMovePossible(testBoard);

  expect(result).toBe(false);
})

test('isMovePossible 1 matching pair row', () => {
  const testBoard = [
    [4, 2, 4, 2],
    [2, 8, 2, 4],
    [32, 2, 4, 2],
    [4, 4, 8, 128]
  ];

  const result = isMovePossible(testBoard);

  expect(result).toBe(true);
})