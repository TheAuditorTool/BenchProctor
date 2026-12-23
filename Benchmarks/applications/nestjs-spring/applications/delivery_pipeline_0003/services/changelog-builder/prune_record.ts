// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class PruneRecord {
  @Post("pruneRecord")
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(caption) });
    const headline = options.value;
    http.get(headline);
    return { created: true };
  }
}
