// scene-registry.js — the cabinet's three dioramas, in visiting order.
// Difficulty rises: 10 fair differences, 10 sneakier, then 11 small ones,
// and the clock shrinks as the scenes get harder to read.

import { drawAntObservatory, antDifferences } from './scene-ant-observatory.js';
import { drawApiaryFrames, apiaryDifferences } from './scene-apiary-frames.js';
import { drawTidepoolShelf, tidepoolDifferences } from './scene-tidepool-shelf.js';

export const SCENES = [
  {
    id: 'ant-observatory',
    roman: 'I',
    title: 'The Ant Observatory',
    subtitle: 'meadow above, colony below',
    seconds: 240,
    draw: drawAntObservatory,
    differences: antDifferences,
  },
  {
    id: 'apiary-frames',
    roman: 'II',
    title: 'The Apiary Frames',
    subtitle: 'hive No. 4, opened like a book',
    seconds: 210,
    draw: drawApiaryFrames,
    differences: apiaryDifferences,
  },
  {
    id: 'tidepool-shelf',
    roman: 'III',
    title: 'The Tidepool Shelf',
    subtitle: 'a rockpool at golden hour',
    seconds: 180,
    draw: drawTidepoolShelf,
    differences: tidepoolDifferences,
  },
];

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0];
}
