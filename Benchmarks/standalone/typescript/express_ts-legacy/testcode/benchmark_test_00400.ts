// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import { NextFunction, Router } from "express";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

const mergeDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const reportSpecs = jsYaml.loadAll(String(userInput), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeDrivers(req, res).catch(next); });
export default router;
