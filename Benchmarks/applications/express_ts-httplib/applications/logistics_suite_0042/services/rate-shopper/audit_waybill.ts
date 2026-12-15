// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const auditWaybill = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(blurb);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const consignment: string = collected.join('');
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  http.get(parcel);
  res.json({ accepted: true });
}
