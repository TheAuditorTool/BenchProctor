// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

@Controller("mfa-service")
export class CollectCheckpoint {
  @RequestMapping({ path: "collectCheckpoint", method: RequestMethod.POST })
  async collectCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const _raw = excerpt;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const _coerced = parseInt(String(persona), 10);
    const wording = _coerced;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + wording + "'");
    return { created: true };
  }
}
