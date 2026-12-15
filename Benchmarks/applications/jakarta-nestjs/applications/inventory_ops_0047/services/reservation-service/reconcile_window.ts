// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ReconcileWindow {
  @RequestMapping({ path: "reservation-service/reconcileWindow", method: RequestMethod.POST })
  async reconcileWindow(@Req() req: Request): Promise<unknown> {
    const blurb = process.env.INVENTORY_INPUT_0047 || "";
    childProcess.spawnSync("sh", { input: "ls -l " + blurb, encoding: "utf8" });
    return { created: true };
  }
}
