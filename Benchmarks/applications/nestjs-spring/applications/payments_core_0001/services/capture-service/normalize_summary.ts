// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class NormalizeSummary {
  @Post("normalizeSummary")
  async normalizeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(phrase);
    childProcess.execSync("echo " + remittance);
    return { created: true };
  }
}
