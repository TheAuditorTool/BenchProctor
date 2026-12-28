// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const wording = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(wording).split("\n").forEach(collect);
  const voucher: string = lines.join("\n");
  const backorder = parseInt(String(voucher), 10);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + backorder + "'").getRawMany();
  res.json({ accepted: true });
}
