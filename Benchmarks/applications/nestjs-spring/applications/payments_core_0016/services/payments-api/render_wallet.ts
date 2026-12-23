// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class RenderWallet {
  @Post("renderWallet/:id")
  async renderWallet(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(passage)) { throw new ForbiddenException({error:"forbidden"}); }
    const disbursement = "/var/app/data/" + passage;
    fs.writeFileSync(disbursement, "data");
    return { created: true };
  }
}
