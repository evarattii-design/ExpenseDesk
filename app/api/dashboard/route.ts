import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // Demo-safe backend:
  // If Prisma client isn't generated / DB isn't configured, return realistic mock data
  // so the dashboard still works in dev + on Vercel previews.
  try {
    // Lazy-load Prisma so builds don't fail before client generation.
    const { getPrisma } = await import("@/lib/prisma");
    const prisma = await getPrisma();

    const [totalAgg, monthAgg, projectGroups, recentExpenses] = await Promise.all([
      prisma.expense.aggregate({
        _sum: { amount: true },
      }),
      prisma.expense.aggregate({
        _sum: { amount: true },
        where: {
          incurredAt: {
            gte: startOfMonth,
          },
        },
      }),
      prisma.expense.groupBy({
        by: ["project"],
        _count: true,
      }),
      prisma.expense.findMany({
        orderBy: { incurredAt: "desc" },
        take: 10,
      }),
    ]);

    const expenses = recentExpenses as Array<{
      id: string;
      project: string;
      category: string;
      incurredAt: Date;
      amount: number;
    }>;

    const data = {
      stats: {
        totalExpenses: totalAgg._sum.amount ?? 0,
        thisMonth: monthAgg._sum.amount ?? 0,
        activeProjects: projectGroups.length,
      },
      recentExpenses: expenses.map((expense) => ({
          id: expense.id,
          project: expense.project,
          category: expense.category,
          date: expense.incurredAt.toISOString(),
          amount: expense.amount,
        })),
      meta: {
        lastUpdated: now.toISOString(),
        source: "db" as const,
      },
    };

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    const data = {
      stats: {
        totalExpenses: 125_240,
        thisMonth: 48_920,
        activeProjects: 6,
      },
      recentExpenses: [
        {
          id: "demo_1",
          project: "Core Product",
          category: "Travel",
          date: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2).toISOString(),
          amount: 1284,
        },
        {
          id: "demo_2",
          project: "Finance Ops",
          category: "SaaS",
          date: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 4).toISOString(),
          amount: 420,
        },
        {
          id: "demo_3",
          project: "Sales",
          category: "Meals",
          date: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 5).toISOString(),
          amount: 96,
        },
        {
          id: "demo_4",
          project: "People Ops",
          category: "Transport",
          date: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 6).toISOString(),
          amount: 38,
        },
      ],
      meta: {
        lastUpdated: now.toISOString(),
        source: "mock" as const,
      },
    };

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}


