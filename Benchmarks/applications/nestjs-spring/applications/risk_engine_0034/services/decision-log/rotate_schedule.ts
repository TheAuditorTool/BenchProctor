// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("decision-log")
export class RotateSchedule {
  @RequestMapping({ path: "rotateSchedule", method: RequestMethod.POST })
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.referer as string) || "";
    const verdict = decodeURIComponent(paragraph);
    childProcess.spawnSync("sh", { input: "ls -l " + verdict, encoding: "utf8" });
    return { created: true };
  }
}
