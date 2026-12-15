// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resolveBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(tagline);
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ accepted: true });
}
