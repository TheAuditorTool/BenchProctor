// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.host as string) || "";
  const formData = Object.freeze({ payload: heading });
  const parcel = formData.payload;
  http.get(parcel);
  res.json({ accepted: true });
}
