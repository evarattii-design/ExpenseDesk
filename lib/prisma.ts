type ExpenseAPI = {
  aggregate: (args: unknown) => Promise<{ _sum: { amount: number | null } }>;
  groupBy: (args: unknown) => Promise<unknown[]>;
  findMany: (args: unknown) => Promise<unknown[]>;
};

export type PrismaLike = {
  expense: ExpenseAPI;
};

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaLike | undefined;
};

type PrismaClientCtor = new (args?: unknown) => PrismaLike;

export async function getPrisma(): Promise<PrismaLike> {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  const mod = (await import("@prisma/client")) as unknown as {
    PrismaClient?: PrismaClientCtor;
  };

  if (!mod.PrismaClient) {
    throw new Error("PrismaClient is unavailable. Run `prisma generate`.");
  }

  const client = new mod.PrismaClient({
    log: ["error", "warn"],
  }) as PrismaLike;

  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  return client;
}

