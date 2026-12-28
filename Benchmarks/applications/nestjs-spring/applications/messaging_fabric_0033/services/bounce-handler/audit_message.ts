// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class AuditMessage {
  @RequestMapping({ path: "bounce-handler/auditMessage", method: RequestMethod.POST })
  async auditMessage(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.accept as string) || "";
    const bulletin = String(headline).split(/[ \t]+/).join(" ");
    return String(bulletin).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  }
}
