// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class PruneConfig {
  @Post("pruneConfig")
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    let handshake;
    try { handshake = JSON.parse(transcript).value || ""; }
    catch (e) { handshake = String(transcript); }
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
