// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const renderReservation = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.authorization as string) || "";
  const payload = { get value() { return citation; } };
  const backorder = payload.value;
  http.get(backorder);
  res.json({ accepted: true });
}
