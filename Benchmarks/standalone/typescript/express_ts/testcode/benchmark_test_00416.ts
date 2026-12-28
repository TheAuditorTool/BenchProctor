// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const lockSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tile = String(req.query.expanded ?? "true");
  const listingTile = ["true", "1", "yes", "on"].includes(String(tile).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", listingTile);
  const passagePiece = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = passagePiece.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const fragmentUnit = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  eval(fragmentUnit);
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", lockSegments);
export default router;
