// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const publishSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const formData = Object.freeze({ payload: preface });
  const parcel = formData.payload;
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ accepted: true });
}
