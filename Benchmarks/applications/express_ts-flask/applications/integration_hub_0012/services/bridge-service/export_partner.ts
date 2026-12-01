// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const exportPartner = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.host as string) || "";
  const formData = Object.freeze({ payload: subtitle });
  const handshake = formData.payload;
  http.get(handshake);
  res.json({ accepted: true });
}
