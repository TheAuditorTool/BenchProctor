// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("ledger-sync")
export class FetchThreshold {
  @RequestMapping({ path: "fetchThreshold", method: RequestMethod.POST })
  async fetchThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const remittance = String(phrase).split(/[ \t]+/).join(" ");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(remittance)) { throw new ForbiddenException({error:"forbidden"}); }
    const arrears = "/var/app/data/" + remittance;
    fs.writeFileSync(arrears, "data");
    return { created: true };
  }
}
