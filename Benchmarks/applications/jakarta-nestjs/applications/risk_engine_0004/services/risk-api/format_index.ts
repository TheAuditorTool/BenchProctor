// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class FormatIndex {
  @RequestMapping({ path: "risk-api/formatIndex", method: RequestMethod.POST })
  async formatIndex(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.query.id as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(subtitle) });
    const grievance = options.value;
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + grievance, "data");
    return { created: true };
  }
}
