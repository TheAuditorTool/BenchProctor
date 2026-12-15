// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class AuditHeader {
  @RequestMapping({ path: "catalog-api/auditHeader", method: RequestMethod.POST })
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const _raw = notice;
    const restock = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpecs = jsYaml.loadAll(String(restock), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
