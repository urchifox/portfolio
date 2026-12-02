import {init as initSchemeToggle} from './scheme-toggle.js';
import {init as initAdditions} from './additions-card.js';
import {init as initProjects} from './projects.js';
import {init as initModal} from './modal.js';
import {init as initHeader} from './header.js';

const features: Array<[name: string, init: () => void]> = [
  ['scheme-toggle', initSchemeToggle],
  ['additions', initAdditions],
  ['projects', initProjects],
  ['modal', initModal],
  ['header', initHeader],
];

for (const [name, init] of features) {
  try {
    init();
  } catch (error) {
    console.error(`[${name}] failed to initialise`, error);
  }
}
