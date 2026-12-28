// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("approval-gate")
export class ReconcileRoster {
  @Post("reconcileRoster")
  async reconcileRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(citation));
    const memo = chunks.join("");
    fs.writeFileSync("/var/uploads/" + memo, "data");
    return { created: true };
  }
}
