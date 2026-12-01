// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const reconcileConnector = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const [handshake] = String(subtitle).split(',');
  res.send(shared.escapeHtml(handshake));
}
