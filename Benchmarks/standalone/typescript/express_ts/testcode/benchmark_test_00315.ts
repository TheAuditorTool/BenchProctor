// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const mergeItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const column = String(userInput);
  const pieceUnit = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (pieceUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = pieceUnit.payload;
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
