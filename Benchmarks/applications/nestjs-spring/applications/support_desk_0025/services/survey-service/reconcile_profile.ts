// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class ReconcileProfile {
  @RequestMapping({ path: "survey-service/reconcileProfile", method: RequestMethod.POST })
  async reconcileProfile(@Req() req: Request): Promise<unknown> {
    const heading = (req.query.id as string) || "";
    const grievance = String(heading).split(/[ \t]+/).join(" ");
    fs.unlinkSync("/var/app/data/" + grievance);
    return { created: true };
  }
}
