// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("alert-router")
export class RouteAlert {
  @Post("routeAlert")
  async routeAlert(@Req() req: Request): Promise<unknown> {
    const remark = req.body.telemetry_payload || "";
    return new StreamableFile(Buffer.from("<section>" + remark + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
