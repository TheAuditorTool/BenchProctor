// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class MergeSchedule {
  @Post("mergeSchedule")
  async mergeSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const _obj: Record<string, string> = { payload: footnote };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const summary: string = _obj[_field];
    await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
