// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.params.id as string) || "";
  let handshake;
  try { handshake = JSON.parse(passage).value || passage; }
  catch (e) { handshake = passage; }
  JSON.parse(handshake);
  res.json({ accepted: true });
}
