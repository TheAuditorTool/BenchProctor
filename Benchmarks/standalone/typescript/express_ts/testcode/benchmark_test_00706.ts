// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const listSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  let snapshot;
  try { snapshot = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (snapshot && snapshot.address && typeof snapshot.address.city === "string") {
    const noteRecord = snapshot.address.city.toUpperCase();
    res.json({ city: noteRecord }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ accepted: true });
}
