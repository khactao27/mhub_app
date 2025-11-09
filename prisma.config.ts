import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: 'postgresql://neondb_owner:npg_D4tyadNeOm9n@ep-soft-union-a1suvxjo-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
  },
});
