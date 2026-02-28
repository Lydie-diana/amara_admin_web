"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_CONFIG } from "@/lib/constants";
import { formatCFA, formatRelative, truncateId } from "@/lib/format";
import type { EnrichedOrder, OrderStatus } from "@/lib/types";
import { ArrowRight } from "lucide-react";

export function RecentOrdersTable({ orders }: { orders: EnrichedOrder[] }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold">
          Commandes recentes
        </CardTitle>
        <Link
          href="/admin/orders"
          className="text-sm text-[#E62050] hover:underline flex items-center gap-1"
        >
          Voir tout
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">ID</TableHead>
              <TableHead className="text-xs">Client</TableHead>
              <TableHead className="text-xs">Restaurant</TableHead>
              <TableHead className="text-xs">Statut</TableHead>
              <TableHead className="text-xs text-right">Total</TableHead>
              <TableHead className="text-xs text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-gray-400 py-8">
                  Aucune commande recente
                </TableCell>
              </TableRow>
            )}
            {orders.map((order) => {
              const statusConfig =
                ORDER_STATUS_CONFIG[order.status as OrderStatus];
              return (
                <TableRow key={order._id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-mono text-xs text-gray-500">
                    <Link href={`/admin/orders/${order._id}`}>
                      {truncateId(order._id)}
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm">
                    {order.clientName || "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {order.restaurantName || "—"}
                  </TableCell>
                  <TableCell>
                    {statusConfig && (
                      <Badge
                        variant="secondary"
                        className={`${statusConfig.bg} ${statusConfig.text} text-xs font-medium border-0`}
                      >
                        {statusConfig.label}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm font-medium text-right">
                    {formatCFA(order.total)}
                  </TableCell>
                  <TableCell className="text-xs text-gray-400 text-right">
                    {formatRelative(order._creationTime)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
