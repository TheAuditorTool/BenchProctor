// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "reorder-service", scope: Scope.DEFAULT })
export class RotateHeader {
  @Post("rotateHeader/:id")
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    fs.writeFileSync("/var/uploads/" + snippet, "data");
    return { created: true };
  }
}
