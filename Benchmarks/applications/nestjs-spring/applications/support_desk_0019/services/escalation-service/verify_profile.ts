// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class VerifyProfile {
  @RequestMapping({ path: "escalation-service/verifyProfile", method: RequestMethod.POST })
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    const grievance = String(note).split(",").map((part) => part.trim()).join(",");
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
    return fileContent;
  }
}
