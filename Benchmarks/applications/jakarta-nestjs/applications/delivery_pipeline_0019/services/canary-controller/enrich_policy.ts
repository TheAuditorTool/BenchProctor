// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class EnrichPolicy {
  @Post("enrichPolicy")
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const memo = joi.string().validate(requestValue).value;
    let subject;
    try { subject = JSON.parse(memo).value || ""; }
    catch (e) { subject = String(memo); }
    const summary = "/var/app/data/" + path.basename(subject);
    fs.unlinkSync(summary);
    return { created: true };
  }
}
