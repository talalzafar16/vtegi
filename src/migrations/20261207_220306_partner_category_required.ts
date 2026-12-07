import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "partners" ALTER COLUMN "partner_category_id" SET NOT NULL;
  ALTER TABLE "partners" DROP COLUMN "category";
  DROP TYPE "public"."enum_partners_category";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_partners_category" AS ENUM('distributor', 'hardware', 'software', 'security', 'cloud');
  ALTER TABLE "partners" ALTER COLUMN "partner_category_id" DROP NOT NULL;
  ALTER TABLE "partners" ADD COLUMN "category" "enum_partners_category";`)
}
