// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller()
export class EvaluateFlag {
  @RequestMapping({ path: "feature-flags/evaluateFlag", method: RequestMethod.POST })
  @UseGuards(AuthGuard)
  async evaluateFlag(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-host"] as string) || "";
    const [persona] = String(note).split(',');
    await fetch("http://job-service:8080/ScheduleJob", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
