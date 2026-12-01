// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";

export const renderBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const remittance: string = shared.passthrough(subtitle);
  http.get(remittance);
  res.json({ accepted: true });
}
