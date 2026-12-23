// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";

@Controller()
export class SummarizeBatch {
  @RequestMapping({ path: "taxonomy-service/summarizeBatch", method: RequestMethod.POST })
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const byline: string = normalize(note);
    const reportSpec = jsYaml.load(String(byline), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
