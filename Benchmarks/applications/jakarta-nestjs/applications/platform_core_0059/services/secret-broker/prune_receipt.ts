// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("secret-broker")
export class PruneReceipt {
  @RequestMapping({ path: "pruneReceipt", method: RequestMethod.POST })
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
    return { created: true };
  }
}
