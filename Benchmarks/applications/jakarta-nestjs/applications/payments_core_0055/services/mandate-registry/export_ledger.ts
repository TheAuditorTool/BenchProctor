// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("mandate-registry")
export class ExportLedger {
  @RequestMapping({ path: "exportLedger", method: RequestMethod.POST })
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const remittance = remark != null ? remark : '';
    const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
