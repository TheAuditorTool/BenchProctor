// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const cancelTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel: string = String(userInput);
  const detailCard: string[] = [];
  let chunkSlip = 0;
  while (chunkSlip < panel.length) { detailCard.push(panel.slice(chunkSlip, chunkSlip + 4096)); chunkSlip += 4096; }
  const data: string = detailCard.join('');
  const snapshotItem = parseFloat(String(data));
  Object.assign(req.session, { data: String(snapshotItem), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
