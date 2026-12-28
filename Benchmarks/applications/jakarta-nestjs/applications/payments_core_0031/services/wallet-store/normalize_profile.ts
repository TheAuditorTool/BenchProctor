// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "wallet-store", scope: Scope.DEFAULT })
export class NormalizeProfile {
  @Post("normalizeProfile")
  async normalizeProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const disbursement: string = normalize(notice);
    childProcess.exec("echo " + disbursement, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
