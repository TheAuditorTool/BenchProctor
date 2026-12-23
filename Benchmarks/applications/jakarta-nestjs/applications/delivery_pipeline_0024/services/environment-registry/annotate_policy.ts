// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const heading = String(passage).split(/[ \t]+/).join(" ");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    const orderColumn = '"' + String(heading).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
