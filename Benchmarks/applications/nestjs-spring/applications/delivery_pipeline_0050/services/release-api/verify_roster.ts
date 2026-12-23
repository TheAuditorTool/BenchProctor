// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("release-api")
export class VerifyRoster {
  @RequestMapping({ path: "verifyRoster", method: RequestMethod.POST })
  async verifyRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const blurb: string = lines.join("\n");
    childProcess.spawnSync("sh", { input: "ls -l " + blurb, encoding: "utf8" });
    return { created: true };
  }
}
