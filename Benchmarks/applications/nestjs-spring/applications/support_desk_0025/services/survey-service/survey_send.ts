// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SendSurvey {
  @RequestMapping({ path: "survey-service/sendSurvey", method: RequestMethod.POST })
  async sendSurvey(@Req() req: Request): Promise<unknown> {
    const heading = process.env.SUPPORT_INPUT_0025 || "";
    const grievance = String(heading).split(/[ \t]+/).join(" ");
    await fetch("http://support-api:8080/CreateTicket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
