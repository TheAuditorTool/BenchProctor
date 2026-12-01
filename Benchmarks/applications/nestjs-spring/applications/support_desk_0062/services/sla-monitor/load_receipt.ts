// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("sla-monitor")
export class LoadReceipt {
  @Post("loadReceipt")
  async loadReceipt(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-custom-header"] as string) || "";
    const _raw = blurb;
    const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
    const grievance = "/var/app/data/" + path.basename(inquiry);
    fs.writeFileSync(grievance, "data");
    return { created: true };
  }
}
