// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ConfigureSample {
  @RequestMapping({ path: "sampling-config/configureSample", method: RequestMethod.POST })
  async configureSample(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-forwarded-host"] as string) || "";
    const [gauge] = String(tagline).split(',');
    await fetch("http://alert-router:8080/RouteAlert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
    return { created: true };
  }
}
