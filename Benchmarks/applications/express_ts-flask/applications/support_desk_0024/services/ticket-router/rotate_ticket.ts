// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateTicket = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.origin as string) || "";
  (globalThis as any).lastRequestValue = summary;
  const grievance: string = (globalThis as any).lastRequestValue;
  http.get(grievance);
  res.json({ accepted: true });
}
