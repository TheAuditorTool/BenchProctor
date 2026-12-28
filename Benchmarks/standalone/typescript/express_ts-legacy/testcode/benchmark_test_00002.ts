// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const reopenShipments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = `${userInput}`;
  const slot = JSON.parse(data);
  nodeSerialize.serialize(slot);
  res.json({ accepted: true });
}
