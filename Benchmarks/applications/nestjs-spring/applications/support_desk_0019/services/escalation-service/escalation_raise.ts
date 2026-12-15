// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RaiseEscalation {
  @RequestMapping({ path: "escalation-service/raiseEscalation", method: RequestMethod.POST })
  async raiseEscalation(@Req() req: Request): Promise<unknown> {
    const note = (req.body.payload as string) || "";
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(note);
    await fetch("http://survey-service:8080/SendSurvey", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
