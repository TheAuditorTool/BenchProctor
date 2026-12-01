// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditShipment = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(phrase);
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  res.send("<div>" + consignment + "</div>");
}
