// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class FetchReport {
  @Post("fetchReport/:id")
  async fetchReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const summary = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
    const _record = JSON.parse(summary);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
