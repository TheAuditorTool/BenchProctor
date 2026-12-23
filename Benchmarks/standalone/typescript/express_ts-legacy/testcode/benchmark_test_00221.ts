// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import Ajv from "ajv";

const showCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const row = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(row);
  const userInput = row.value;
  const data = nodeUtil.format("%s", userInput);
  const titleTile = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const memo = crypto.getRandomValues(new Uint8Array(16));
  const quote = Buffer.from(memo);
  const token = Array.from(quote, (extent: number) => titleTile[extent % titleTile.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default showCourses;
