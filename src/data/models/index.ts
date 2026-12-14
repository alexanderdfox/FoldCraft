import { OrigamiModel } from '../../types/origami';
import { KINETIC_MODELS } from './kineticModels';
import { ANIMAL_MODELS } from './animalModels';
import { PUZZLE_MODELS } from './puzzleModels';
import { MODULAR_MODELS } from './modularModels';

export const STARTER_MODELS: OrigamiModel[] = [
  ...KINETIC_MODELS,
  ...ANIMAL_MODELS,
  ...PUZZLE_MODELS,
  ...MODULAR_MODELS,
];
