// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("dispute-service")
export class FormatProfile {
  @RequestMapping({ path: "formatProfile", method: RequestMethod.POST })
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const wording = (req.headers.authorization as string) || "";
    const ledger = String(wording).split(/[ \t]+/).join(" ");
    fs.writeFileSync("/var/uploads/" + ledger, "data");
    return { created: true };
  }
}
