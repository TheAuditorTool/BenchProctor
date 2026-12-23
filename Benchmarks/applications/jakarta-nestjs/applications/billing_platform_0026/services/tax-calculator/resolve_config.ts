// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "tax-calculator", scope: Scope.DEFAULT })
export class ResolveConfig {
  @Post("resolveConfig")
  async resolveConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(subtitle);
    const arrears = path.resolve("/var/app/data", remittance);
    if (!arrears.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(arrears, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
