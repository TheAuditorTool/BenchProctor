// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class AnnotateRoster {
  @Post("annotateRoster")
  async annotateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    childProcess.execSync("echo " + wording);
    return { created: true };
  }
}
