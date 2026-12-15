// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("macro-service")
export class ApplyMacro {
  @RequestMapping({ path: "applyMacro", method: RequestMethod.POST })
  async applyMacro(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const [grievance] = String(passage).split(',');
    await fetch("http://escalation-service:8080/RaiseEscalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
