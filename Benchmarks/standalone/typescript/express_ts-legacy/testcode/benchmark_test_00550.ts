// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const holdInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshotPanel = String(userInput).split(',').filter((piece) => piece.length > 0);
  const data = snapshotPanel.join(' ');
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}
