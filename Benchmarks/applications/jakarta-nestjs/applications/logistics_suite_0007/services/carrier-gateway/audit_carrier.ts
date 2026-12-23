// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class AuditCarrier {
  @RequestMapping({ path: "carrier-gateway/auditCarrier", method: RequestMethod.POST })
  async auditCarrier(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["user-agent"] as string) || "";
    const consignment = footnote != null ? footnote : '';
    return shared.escapeHtml(consignment);
  }
}
