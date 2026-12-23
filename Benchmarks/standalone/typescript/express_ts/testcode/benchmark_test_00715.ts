// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

const archiveShipments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const piece = String(req.query.offset ?? "0");
  const clauseBlock = parseInt(String(piece), 10);
  res.set("X-Offset", String(clauseBlock));
  const passage = userInput;
  const data = (passage && passage.length > 0) ? passage : 'default';
  const part = parseInt(String(data), 10);
  const portion = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await portion.initialize();
  await portion.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + part + "'").getRawMany();
  res.json({ accepted: true });
}

export default archiveShipments;
