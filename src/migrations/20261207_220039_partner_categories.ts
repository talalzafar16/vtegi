import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "partner_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "partners" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "partners" ADD COLUMN "partner_category_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "partner_categories_id" integer;
  CREATE INDEX "partner_categories__order_idx" ON "partner_categories" USING btree ("_order");
  CREATE UNIQUE INDEX "partner_categories_slug_idx" ON "partner_categories" USING btree ("slug");
  CREATE INDEX "partner_categories_updated_at_idx" ON "partner_categories" USING btree ("updated_at");
  CREATE INDEX "partner_categories_created_at_idx" ON "partner_categories" USING btree ("created_at");
  ALTER TABLE "partners" ADD CONSTRAINT "partners_partner_category_id_partner_categories_id_fk" FOREIGN KEY ("partner_category_id") REFERENCES "public"."partner_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partner_categories_fk" FOREIGN KEY ("partner_categories_id") REFERENCES "public"."partner_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "partners_partner_category_idx" ON "partners" USING btree ("partner_category_id");
  CREATE INDEX "payload_locked_documents_rels_partner_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("partner_categories_id");`)

  // The five fixed categories become editable ones, in the same order; partners keep their category.
  await db.execute(sql`
  INSERT INTO "partner_categories" ("_order", "title", "slug") VALUES
    ('a0', 'Distributors', 'distributors'),
    ('a1', 'Hardware vendors', 'hardware-vendors'),
    ('a2', 'Software vendors', 'software-vendors'),
    ('a3', 'Security vendors', 'security-vendors'),
    ('a4', 'Cloud vendors', 'cloud-vendors');
  UPDATE "partners" SET "partner_category_id" = c."id"
  FROM "partner_categories" c
  JOIN (VALUES
    ('distributor', 'distributors'),
    ('hardware', 'hardware-vendors'),
    ('software', 'software-vendors'),
    ('security', 'security-vendors'),
    ('cloud', 'cloud-vendors')
  ) AS m("old", "slug") ON m."slug" = c."slug"
  WHERE "partners"."category"::text = m."old";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "partner_categories" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "partner_categories" CASCADE;
  ALTER TABLE "partners" DROP CONSTRAINT "partners_partner_category_id_partner_categories_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_partner_categories_fk";
  
  DROP INDEX "partners_partner_category_idx";
  DROP INDEX "payload_locked_documents_rels_partner_categories_id_idx";
  ALTER TABLE "partners" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "partners" DROP COLUMN "partner_category_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "partner_categories_id";`)
}
