// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("trace-collector")
export class CollectTrace {
  @RequestMapping({ path: "collectTrace", method: RequestMethod.POST })
  async collectTrace(@Req() req: Request): Promise<unknown> {
    const heading = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const cohort = heading != null ? heading : '';
    await fetch("http://dashboard-api:8080/QueryDashboard", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
    return { created: true };
  }
}
