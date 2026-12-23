// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("dispute-service")
export class PruneRecord {
  @RequestMapping({ path: "pruneRecord", method: RequestMethod.POST })
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subject).split("\n").forEach(collect);
    const ledger: string = lines.join("\n");
    const reportSpecs = jsYaml.loadAll(String(ledger), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
