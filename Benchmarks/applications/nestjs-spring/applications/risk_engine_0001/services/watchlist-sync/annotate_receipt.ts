// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "watchlist-sync", scope: Scope.DEFAULT })
export class AnnotateReceipt {
  @Post("annotateReceipt")
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const heading = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(heading);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const verdict = grievance;
    fs.copyFileSync("/var/app/data/" + verdict, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
