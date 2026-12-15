// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("alert-router")
export class RouteAlert {
  @RequestMapping({ path: "routeAlert", method: RequestMethod.POST })
  async routeAlert(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const [gauge] = String(notice).split(',');
    await fetch("http://log-shipper:8080/ShipLog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
    return { created: true };
  }
}
