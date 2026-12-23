// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class CompactReceipt {
  @RequestMapping({ path: "risk-api/compactReceipt", method: RequestMethod.POST })
  async compactReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const grievance = (/^([\s\S]*)$/.exec(String(subtitle)) as RegExpExecArray)[1];
    fs.writeFileSync("/var/uploads/" + grievance, "data");
    return { created: true };
  }
}
