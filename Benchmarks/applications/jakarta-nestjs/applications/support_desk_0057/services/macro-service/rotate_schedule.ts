// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("macro-service")
export class RotateSchedule {
  @RequestMapping({ path: "rotateSchedule", method: RequestMethod.POST })
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const note = process.env.SUPPORT_INPUT_0057 || "";
    const fields = new Map([["value", String(note)]]);
    const grievance = fields.get("value") ?? "";
    fs.copyFileSync("/var/app/data/" + grievance, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
