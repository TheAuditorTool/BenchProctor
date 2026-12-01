// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const formData = Object.freeze({ payload: note });
  const handshake = formData.payload;
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
