// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "log-shipper", scope: Scope.DEFAULT })
export class ShipLog {
  @Post("shipLog")
  async shipLog(@Req() req: Request): Promise<unknown> {
    const wording = req.body.telemetry_payload || "";
    childProcess.spawnSync("sh", { input: "ls -l " + wording, encoding: "utf8" });
    return { created: true };
  }
}
