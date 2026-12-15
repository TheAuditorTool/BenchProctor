// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("attachment-store")
export class StoreAttachment {
  @RequestMapping({ path: "storeAttachment", method: RequestMethod.POST })
  async storeAttachment(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.field as string) || "";
    let inquiry;
    try { inquiry = JSON.parse(snippet).value || snippet; }
    catch (e) { inquiry = snippet; }
    await fetch("http://sla-monitor:8080/CheckSla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
