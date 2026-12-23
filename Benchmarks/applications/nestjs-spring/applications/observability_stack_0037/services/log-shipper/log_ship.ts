// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("log-shipper")
export class ShipLog {
  @RequestMapping({ path: "shipLog", method: RequestMethod.POST })
  async shipLog(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-for"] as string) || "";
    const transform = (v: string): string => v.trim();
    const gauge: string = transform(snippet);
    await fetch("http://alert-router:8080/RouteAlert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
    return { created: true };
  }
}
