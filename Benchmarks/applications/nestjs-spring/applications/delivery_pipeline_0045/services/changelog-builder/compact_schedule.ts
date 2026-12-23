// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class CompactSchedule {
  @RequestMapping({ path: "changelog-builder/compactSchedule", method: RequestMethod.POST })
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.accept as string) || "";
    const fields = new Map([["value", String(paragraph)]]);
    const tagline = fields.get("value") ?? "";
    fs.writeFileSync("/var/uploads/" + tagline, "data");
    return { created: true };
  }
}
