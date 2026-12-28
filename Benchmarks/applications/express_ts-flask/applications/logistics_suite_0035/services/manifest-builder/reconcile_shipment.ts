// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const reconcileShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  await axios.create({ baseURL: String(consignment), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
