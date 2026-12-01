// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("sla-monitor")
export class CheckSla {
  @Post("checkSla")
  async checkSla(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body?.field as string) || "";
    const tokens = String(blurb).split(',').filter((t) => t.length > 0);
    const inquiry = tokens.join(' ');
    await fetch("http://support-api:8080/CreateTicket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
