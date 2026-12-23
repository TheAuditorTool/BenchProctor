// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
  const handshake = options.value;
  const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
  res.send(fileContent);
}
