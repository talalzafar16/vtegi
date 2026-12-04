import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_show" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_title" varchar DEFAULT 'VTEGI e-Commerce Store' NOT NULL;
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_description" varchar DEFAULT 'Browse and purchase hardware, software, and licensing directly.' NOT NULL;
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_tags" varchar DEFAULT 'Hardware · Software · Licensing';
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_cta_label" varchar DEFAULT 'Shop Now' NOT NULL;
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_show_badge" boolean DEFAULT false;
  ALTER TABLE "home_page" ADD COLUMN "solutions_store_card_badge_text" varchar DEFAULT 'Coming soon';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_show";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_title";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_description";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_tags";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_cta_label";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_show_badge";
  ALTER TABLE "home_page" DROP COLUMN "solutions_store_card_badge_text";`)
}
