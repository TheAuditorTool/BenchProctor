// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class AuditAlert {
  @RequestMapping({ path: "sampling-config/auditAlert", method: RequestMethod.POST })
  async auditAlert(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const cohort = nodeUtil.format("%s", heading);
    childProcess.spawnSync("sh", { input: "ls -l " + cohort, encoding: "utf8" });
    return { created: true };
  }
}
