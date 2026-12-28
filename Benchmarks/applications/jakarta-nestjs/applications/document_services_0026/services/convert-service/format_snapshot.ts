// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

@Controller("convert-service")
export class FormatSnapshot {
  @RequestMapping({ path: "formatSnapshot", method: RequestMethod.POST })
  async formatSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(preface);
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + addendum);
    return { created: true };
  }
}
