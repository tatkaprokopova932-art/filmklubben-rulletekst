import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TABLE "home_page_blocks_film_night_block" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "film_night_id" integer NOT NULL,
  "block_name" varchar
  );
  
  CREATE TABLE "home_page_blocks_reviews_block" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "heading" varchar DEFAULT 'Film Reviews' NOT NULL,
  "block_name" varchar

  );
  
  CREATE TABLE "home_page_blocks_articles_block" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "heading" varchar DEFAULT 'Latest Articles' NOT NULL,
  "block_name" varchar
  );
  
  CREATE TABLE "home_page" (
  "id" serial PRIMARY KEY NOT NULL,
  "updated_at" timestamp(3) with time zone,
  "created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_page_rels" (
  "id" serial PRIMARY KEY NOT NULL,
  "order" integer,
  "parent_id" integer NOT NULL,
  "path" varchar NOT NULL,
  "reviews_id" integer,
  "articles_id" integer
  );
  
  ALTER TABLE "home_page_blocks_film_night_block" ADD CONSTRAINT "home_page_blocks_film_night_block_film_night_id_film_nights_id_fk" FOREIGN KEY ("film_night_id") REFERENCES "public"."film_nights"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_blocks_film_night_block" ADD CONSTRAINT "home_page_blocks_film_night_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_blocks_reviews_block" ADD CONSTRAINT "home_page_blocks_reviews_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_blocks_articles_block" ADD CONSTRAINT "home_page_blocks_articles_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_rels" ADD CONSTRAINT "home_page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_rels" ADD CONSTRAINT "home_page_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_rels" ADD CONSTRAINT "home_page_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_blocks_film_night_block_order_idx" ON "home_page_blocks_film_night_block" USING btree ("_order");
  CREATE INDEX "home_page_blocks_film_night_block_parent_id_idx" ON "home_page_blocks_film_night_block" USING btree ("_parent_id");
  CREATE INDEX "home_page_blocks_film_night_block_path_idx" ON "home_page_blocks_film_night_block" USING btree ("_path");
  CREATE INDEX "home_page_blocks_film_night_block_film_night_idx" ON "home_page_blocks_film_night_block" USING btree ("film_night_id");
  CREATE INDEX "home_page_blocks_reviews_block_order_idx" ON "home_page_blocks_reviews_block" USING btree ("_order");
  CREATE INDEX "home_page_blocks_reviews_block_parent_id_idx" ON "home_page_blocks_reviews_block" USING btree ("_parent_id");
  CREATE INDEX "home_page_blocks_reviews_block_path_idx" ON "home_page_blocks_reviews_block" USING btree ("_path");
  CREATE INDEX "home_page_blocks_articles_block_order_idx" ON "home_page_blocks_articles_block" USING btree ("_order");
  CREATE INDEX "home_page_blocks_articles_block_parent_id_idx" ON "home_page_blocks_articles_block" USING btree ("_parent_id");
  CREATE INDEX "home_page_blocks_articles_block_path_idx" ON "home_page_blocks_articles_block" USING btree ("_path");
  CREATE INDEX "home_page_rels_order_idx" ON "home_page_rels" USING btree ("order");
  CREATE INDEX "home_page_rels_parent_idx" ON "home_page_rels" USING btree ("parent_id");
  CREATE INDEX "home_page_rels_path_idx" ON "home_page_rels" USING btree ("path");
  CREATE INDEX "home_page_rels_reviews_id_idx" ON "home_page_rels" USING btree ("reviews_id");
  CREATE INDEX "home_page_rels_articles_id_idx" ON "home_page_rels" USING btree ("articles_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "home_page_blocks_film_night_block" CASCADE;
  DROP TABLE "home_page_blocks_reviews_block" CASCADE;
  DROP TABLE "home_page_blocks_articles_block" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "home_page_rels" CASCADE;`)
}
