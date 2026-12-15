// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class AuditPolicy {
  @RequestMapping({ path: "ledger-sync/auditPolicy", method: RequestMethod.POST })
  async auditPolicy(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers.host as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(footnote);
    const _record = JSON.parse(remittance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
