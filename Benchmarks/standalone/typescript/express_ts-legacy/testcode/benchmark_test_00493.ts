// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const extendBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const cardPanel = String(userInput);
  let data;
  switch (cardPanel.startsWith('{') ? 'json' : 'text') {
    case 'json': data = cardPanel.normalize('NFC'); break;
    default: data = cardPanel; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
