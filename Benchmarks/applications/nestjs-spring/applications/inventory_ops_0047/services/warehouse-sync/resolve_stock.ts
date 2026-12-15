// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class ResolveStock {
  @Post("resolveStock")
  async resolveStock(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const restock = String(blurb).split(",").map((part) => part.trim()).join(",");
    const backorder = "/var/app/data/" + path.basename(restock);
    fs.unlinkSync(backorder);
    return { created: true };
  }
}
