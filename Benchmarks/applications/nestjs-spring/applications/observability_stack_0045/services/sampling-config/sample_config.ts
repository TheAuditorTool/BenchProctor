// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ConfigureSample {
  @RequestMapping({ path: "sampling-config/configureSample", method: RequestMethod.POST })
  async configureSample(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["user-agent"] as string) || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const cohort: string = parts.join(',');
    await fetch("http://alert-router:8080/RouteAlert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
    return { created: true };
  }
}
