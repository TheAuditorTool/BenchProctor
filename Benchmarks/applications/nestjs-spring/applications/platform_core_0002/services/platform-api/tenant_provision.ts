// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("platform-api")
export class ProvisionTenant {
  @RequestMapping({ path: "provisionTenant", method: RequestMethod.POST })
  async provisionTenant(@Req() req: Request): Promise<unknown> {
    const subject = process.env.PLATFORM_INPUT_0002 || "";
    const parts: string[] = [];
    for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    await fetch("http://audit-log:8080/AppendAudit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
