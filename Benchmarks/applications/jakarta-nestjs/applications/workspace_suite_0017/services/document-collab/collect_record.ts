// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

@Controller()
export class CollectRecord {
  @RequestMapping({ path: "document-collab/collectRecord", method: RequestMethod.POST })
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const footnote = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + footnote + "'");
    return { created: true };
  }
}
