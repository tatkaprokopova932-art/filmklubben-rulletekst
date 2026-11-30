import * as migration_20261016_185911 from './20261016_185911';
import * as migration_20261122_221011 from './20261122_221011';
import * as migration_20261122_233109 from './20261122_233109';
import * as migration_20261126_150214 from './20261126_150214';
import * as migration_20261129_151827 from './20261129_151827';
import * as migration_20261129_203239 from './20261129_203239';

export const migrations = [
  {
    up: migration_20261016_185911.up,
    down: migration_20261016_185911.down,
    name: '20261016_185911',
  },
  {
    up: migration_20261122_221011.up,
    down: migration_20261122_221011.down,
    name: '20261122_221011',
  },
  {
    up: migration_20261122_233109.up,
    down: migration_20261122_233109.down,
    name: '20261122_233109',
  },
  {
    up: migration_20261126_150214.up,
    down: migration_20261126_150214.down,
    name: '20261126_150214',
  },
  {
    up: migration_20261129_151827.up,
    down: migration_20261129_151827.down,
    name: '20261129_151827',
  },
  {
    up: migration_20261129_203239.up,
    down: migration_20261129_203239.down,
    name: '20261129_203239'
  },
];
