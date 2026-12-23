// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class StoreAttachment {
  @RequestMapping({ path: "attachment-store/storeAttachment", method: RequestMethod.POST })
  async storeAttachment(@Req() req: Request): Promise<unknown> {
    const preface = (req.body as string) || "";
    const parts: string[] = [];
    for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
    const inquiry: string = parts.join(',');
    await fetch("http://knowledge-index:8080/SearchKnowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
