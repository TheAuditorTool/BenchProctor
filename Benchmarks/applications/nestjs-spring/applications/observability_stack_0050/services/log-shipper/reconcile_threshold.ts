// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("log-shipper")
export class ReconcileThreshold {
  @Post("reconcileThreshold")
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    let gauge;
    try { gauge = JSON.parse(subtitle).value || ""; }
    catch (e) { gauge = String(subtitle); }
    JSON.parse(gauge);
    return { created: true };
  }
}
