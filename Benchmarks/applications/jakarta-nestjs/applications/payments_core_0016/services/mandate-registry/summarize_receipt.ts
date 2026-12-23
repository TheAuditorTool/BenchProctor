// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("mandate-registry")
export class SummarizeReceipt {
  @Post("summarizeReceipt")
  async summarizeReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const remittance = passage != null ? passage : '';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(remittance)) { throw new ForbiddenException({error:"forbidden"}); }
    const disbursement = "/var/app/data/" + remittance;
    fs.copyFileSync(disbursement, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
