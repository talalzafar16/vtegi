import * as migration_20261119_150128_baseline from './20261119_150128_baseline';
import * as migration_20261121_114458_brand_logos from './20261121_114458_brand_logos';
import * as migration_20261122_224523_store_show_discounts from './20261122_224523_store_show_discounts';
import * as migration_20261204_105628_home_store_tile from './20261204_105628_home_store_tile';
import * as migration_20261207_220039_partner_categories from './20261207_220039_partner_categories';
import * as migration_20261207_220306_partner_category_required from './20261207_220306_partner_category_required';

export const migrations = [
  {
    up: migration_20261119_150128_baseline.up,
    down: migration_20261119_150128_baseline.down,
    name: '20261119_150128_baseline',
  },
  {
    up: migration_20261121_114458_brand_logos.up,
    down: migration_20261121_114458_brand_logos.down,
    name: '20261121_114458_brand_logos',
  },
  {
    up: migration_20261122_224523_store_show_discounts.up,
    down: migration_20261122_224523_store_show_discounts.down,
    name: '20261122_224523_store_show_discounts',
  },
  {
    up: migration_20261204_105628_home_store_tile.up,
    down: migration_20261204_105628_home_store_tile.down,
    name: '20261204_105628_home_store_tile',
  },
  {
    up: migration_20261207_220039_partner_categories.up,
    down: migration_20261207_220039_partner_categories.down,
    name: '20261207_220039_partner_categories',
  },
  {
    up: migration_20261207_220306_partner_category_required.up,
    down: migration_20261207_220306_partner_category_required.down,
    name: '20261207_220306_partner_category_required'
  },
];
