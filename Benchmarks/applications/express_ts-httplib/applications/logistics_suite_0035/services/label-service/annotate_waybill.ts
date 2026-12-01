// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const annotateWaybill = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const formData = Object.freeze({ payload: phrase });
  const parcel = formData.payload;
  net.connect(80, new URL(String(parcel)).hostname);
  res.json({ accepted: true });
}
