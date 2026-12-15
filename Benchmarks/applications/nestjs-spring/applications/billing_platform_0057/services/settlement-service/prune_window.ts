// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class PruneWindow {
  @Post("pruneWindow")
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const remittance = String(caption).replace(/\u0000/g, "");
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
