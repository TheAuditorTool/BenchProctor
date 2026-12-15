// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class PruneWindow {
  @Post("pruneWindow")
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const restock = String(summary).replace(/\u0000/g, "");
    http.get(restock);
    return { created: true };
  }
}
