// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "reorder-service", scope: Scope.DEFAULT })
export class CollectReceipt {
  @Post("collectReceipt")
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const backorder = String(snippet).replace(/\u0000/g, "");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(backorder));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const restock = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
    return { created: true };
  }
}
