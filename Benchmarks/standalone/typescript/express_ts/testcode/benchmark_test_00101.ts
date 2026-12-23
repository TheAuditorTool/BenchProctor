// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { Router } from "express";
import Ajv from "ajv";

const reassignTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, await require("bcrypt").hash(String(pinParam), 12)]);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  res.json({ username }); return;
}

const router = Router();
router.post("/reassign", reassignTours);
export default router;
