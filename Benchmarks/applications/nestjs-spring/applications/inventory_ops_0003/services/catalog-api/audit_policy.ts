// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class AuditPolicy {
  @RequestMapping({ path: "catalog-api/auditPolicy", method: RequestMethod.POST })
  async auditPolicy(@Req() req: Request): Promise<unknown> {
    const notice = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const _record = JSON.parse(notice);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
