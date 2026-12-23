// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";

@Controller()
export class ArchiveRecord {
  @RequestMapping({ path: "member-directory/archiveRecord", method: RequestMethod.POST })
  async archiveRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const summary = nodeUtil.format("%s", note);
    const reportSpec = jsYaml.load(String(summary), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
