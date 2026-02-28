"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCFA } from "@/lib/format";

interface Props {
  revenue: { today: number; week: number; month: number };
}

export function RevenueChart({ revenue }: Props) {
  const data = [
    { name: "Aujourd'hui", value: revenue.today },
    { name: "Semaine", value: revenue.week },
    { name: "Mois", value: revenue.month },
  ];

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Apercu des revenus
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "#999" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#999" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) =>
                  v >= 1000000
                    ? `${(v / 1000000).toFixed(1)}M`
                    : v >= 1000
                    ? `${(v / 1000).toFixed(0)}K`
                    : String(v)
                }
              />
              <Tooltip
                formatter={(value) => [formatCFA(Number(value)), "Revenu"]}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #eee",
                  fontSize: "13px",
                }}
              />
              <Bar dataKey="value" fill="#E62050" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
