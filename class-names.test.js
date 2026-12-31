import assert from 'node:assert/strict';
import {test} from 'node:test';
import {classLabels} from './class-names.js';

const first = '11111111-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const second = '22222222-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const labels = (codes, rows) => [...classLabels(codes, rows).values()];

test('classes show their name, or their code when they have none', () => {
  assert.deepEqual(labels([first, '7A', '7B'], [{class_code: first, class_name: '8 A', subject: 'Maths'},
    {class_code: '7A', class_name: null, subject: null}]), ['8 A', '7A', '7B']);
});

test('classes with the same name can be told apart', () => {
  const rows = (one, two) => [{class_code: first, class_name: '8 A', subject: one},
    {class_code: second, class_name: '8 A', subject: two}];
  assert.deepEqual(labels([first, second], rows('Maths', 'Physics')), ['8 A · Maths', '8 A · Physics']);
  assert.deepEqual(labels([first, second], rows('', '')), ['8 A · 11111111', '8 A · 22222222']);
});
