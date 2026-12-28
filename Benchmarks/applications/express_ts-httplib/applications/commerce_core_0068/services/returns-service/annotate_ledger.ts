// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = process.env.ORDERS_INPUT_0068 || "";
  const backorder = `${citation}`;
  const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
  res.send(fileContent);
}
