// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class FetchHeader {
  @Post("fetchHeader")
  async fetchHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const verdict: string = parts.join(',');
    childProcess.execFileSync("echo", [verdict]);
    return { created: true };
  }
}
