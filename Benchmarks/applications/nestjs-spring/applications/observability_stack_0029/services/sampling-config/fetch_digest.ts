// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class FetchDigest {
  @RequestMapping({ path: "sampling-config/fetchDigest", method: RequestMethod.POST })
  async fetchDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const gauge = nodeUtil.format("%s", tagline);
    childProcess.spawnSync("sh", { input: "ls -l " + gauge, encoding: "utf8" });
    return { created: true };
  }
}
