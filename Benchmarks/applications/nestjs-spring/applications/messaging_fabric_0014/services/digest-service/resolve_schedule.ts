// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("digest-service")
export class ResolveSchedule {
  @RequestMapping({ path: "resolveSchedule", method: RequestMethod.POST })
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const bulletin = `${summary}`;
    if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
    return { created: true };
  }
}
