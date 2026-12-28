// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class LoadProfile {
  @Post("loadProfile")
  async loadProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const wording = joi.string().validate(requestValue).value;
    let ledger;
    try { ledger = JSON.parse(wording).value || wording; }
    catch (e) { ledger = wording; }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(ledger)) { throw new ForbiddenException({error:"forbidden"}); }
    const disbursement = "/var/app/data/" + ledger;
    fs.copyFileSync(disbursement, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
