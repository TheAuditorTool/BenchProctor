// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class EnrichDunning {
  @Post("enrichDunning")
  async enrichDunning(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const formText = String(wording);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const remittance = formData.payload;
    const dunning = path.resolve("/var/app/data", remittance);
    if (!dunning.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(dunning, "utf8");
    return fileContent;
  }
}
