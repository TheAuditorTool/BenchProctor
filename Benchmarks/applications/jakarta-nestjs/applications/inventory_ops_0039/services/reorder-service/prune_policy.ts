// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("reorder-service")
export class PrunePolicy {
  @Post("prunePolicy")
  async prunePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const backorder = nodeUtil.format("%s", snippet);
    childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
    return { created: true };
  }
}
