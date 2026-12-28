// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const detailLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const element: string[] = [];
  for (const snapshotExtent of String(userInput).split(',')) { if (snapshotExtent !== '') { element.push(snapshotExtent); } }
  const data: string = element.join(',');
  const passage = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = passage;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

export default detailLots;
