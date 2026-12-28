// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("reorder-service")
export class PlanReorder {
  @Post("planReorder")
  async planReorder(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.inventory_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    let restock = "";
    try { restock = fs.realpathSync(path.resolve("/var/app/data", excerpt)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!restock.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(restock, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
