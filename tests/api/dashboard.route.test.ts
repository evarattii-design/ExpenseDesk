const prismaMock = {
  expense: {
    aggregate: jest.fn(),
    groupBy: jest.fn(),
    findMany: jest.fn(),
  },
};

jest.mock("@/lib/prisma", () => {
  return {
    getPrisma: async () => prismaMock,
  };
});

import { GET } from "@/app/api/dashboard/route";
describe("GET /api/dashboard", () => {
  it("returns expected shape with mapped recent expenses", async () => {
    const now = new Date("2026-03-12T10:00:00.000Z");
    jest.useFakeTimers();
    jest.setSystemTime(now);

    (prismaMock.expense.aggregate as unknown as jest.Mock).mockImplementation(
      async (args: unknown) => {
        // first call = total, second call = month
        if (
          typeof args === "object" &&
          args !== null &&
          "where" in (args as Record<string, unknown>)
        ) {
          return { _sum: { amount: 5000 } };
        }
        return { _sum: { amount: 125000 } };
      }
    );

    (prismaMock.expense.groupBy as unknown as jest.Mock).mockResolvedValue([
      { project: "Core", _count: 3 },
      { project: "Sales", _count: 2 },
    ]);

    (prismaMock.expense.findMany as unknown as jest.Mock).mockResolvedValue([
      {
        id: "e1",
        project: "Core",
        category: "SaaS",
        incurredAt: new Date("2026-03-10T00:00:00.000Z"),
        amount: 420,
      },
    ]);

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");

    const json = await res.json();
    expect(json).toEqual({
      stats: {
        totalExpenses: 125000,
        thisMonth: 5000,
        activeProjects: 2,
      },
      recentExpenses: [
        {
          id: "e1",
          project: "Core",
          category: "SaaS",
          date: "2026-03-10T00:00:00.000Z",
          amount: 420,
        },
      ],
      meta: {
        lastUpdated: now.toISOString(),
        source: "db",
      },
    });

    jest.useRealTimers();
  });

  it("does not throw when db returns null sums", async () => {
    (prismaMock.expense.aggregate as unknown as jest.Mock).mockResolvedValue({
      _sum: { amount: null },
    });
    (prismaMock.expense.groupBy as unknown as jest.Mock).mockResolvedValue([]);
    (prismaMock.expense.findMany as unknown as jest.Mock).mockResolvedValue([]);

    const res = await GET();
    const json = await res.json();
    expect(json.stats.totalExpenses).toBe(0);
    expect(json.stats.thisMonth).toBe(0);
    expect(json.stats.activeProjects).toBe(0);
    expect(json.recentExpenses).toEqual([]);
    expect(json.meta.source).toBe("db");
  });
});

