// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("dispute-service")
export class LoadManifest {
  @RequestMapping({ path: "loadManifest", method: RequestMethod.POST })
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    const ledger = `${wording}`;
    if (!["ls", "cat", "date", "whoami"].includes(ledger)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawnSync("sh", { input: "ls -l " + ledger, encoding: "utf8" });
    return { created: true };
  }
}
