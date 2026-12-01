// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const handshake = String(subtitle).slice(0, 200);
  nodeSerialize.unserialize(handshake);
  res.json({ accepted: true });
}
