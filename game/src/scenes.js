// Level table: each level pairs a procedural scene painter with its
// difference catalogue and a par time for the star rating.
import { drawHarborMarket } from './scene-harbor.js';
import { drawSakuraGarden } from './scene-garden.js';
import { drawFestivalBakery } from './scene-bakery.js';
import {
  HARBOR_DIFFERENCES, GARDEN_DIFFERENCES, BAKERY_DIFFERENCES,
} from './differences.js';

export const LEVELS = [
  {
    name: 'Harbor Market',
    blurb: 'Level 1 · a moonlit market by the sea',
    draw: drawHarborMarket,
    differences: HARBOR_DIFFERENCES,
    parSeconds: 90,
    hints: 3,
  },
  {
    name: 'Sakura Garden',
    blurb: 'Level 2 · dawn in the cat garden',
    draw: drawSakuraGarden,
    differences: GARDEN_DIFFERENCES,
    parSeconds: 120,
    hints: 3,
  },
  {
    name: 'Festival Bakery',
    blurb: 'Level 3 · ten sneaky changes indoors',
    draw: drawFestivalBakery,
    differences: BAKERY_DIFFERENCES,
    parSeconds: 150,
    hints: 2,
  },
];

export function differenceById(level, id) {
  return level.differences.find((d) => d.id === id) || null;
}
