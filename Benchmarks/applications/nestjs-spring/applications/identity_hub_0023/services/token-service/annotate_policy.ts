// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "token-service", scope: Scope.DEFAULT })
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const persona = String(subtitle).split(/[ \t]+/).join(" ");
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
