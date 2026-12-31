import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const raw = process.env.AUASS_DATABASE_URL;
  if (!raw) return new PrismaClient();
  const url = new URL(raw);
  url.searchParams.set("connect_timeout", "15");
  return new PrismaClient({ datasourceUrl: url.toString() });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
