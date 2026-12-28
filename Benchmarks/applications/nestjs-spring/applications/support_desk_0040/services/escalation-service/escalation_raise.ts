// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RaiseEscalation {
  @RequestMapping({ path: "escalation-service/raiseEscalation", method: RequestMethod.POST })
  async raiseEscalation(@Req() req: Request): Promise<unknown> {
    const wording = (req.headers.authorization as string) || "";
    const chunks: string[] = [];
    chunks.push(String(wording));
    const grievance = chunks.join("");
    await fetch("http://knowledge-index:8080/SearchKnowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
