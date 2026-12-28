// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import { Router } from "express";
import Ajv from "ajv";

const createCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listingColumn = String(userInput);
  const fragmentUnit = Object.freeze({ payload: listingColumn, size: Buffer.byteLength(listingColumn) });
  if (fragmentUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentUnit.payload;
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = Router();
router.post("/create", createCustomers);
export default router;
