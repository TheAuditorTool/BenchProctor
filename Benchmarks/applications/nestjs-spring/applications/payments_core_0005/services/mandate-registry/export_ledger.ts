// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("mandate-registry")
export class ExportLedger {
  @RequestMapping({ path: "exportLedger", method: RequestMethod.POST })
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const transcript = process.env.PAYMENTS_INPUT_0005 || "";
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const disbursement = payload.value;
    const reportSpecs = jsYaml.loadAll(String(disbursement), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
