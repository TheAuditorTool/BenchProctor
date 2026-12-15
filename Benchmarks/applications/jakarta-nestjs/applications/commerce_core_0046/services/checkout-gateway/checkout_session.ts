// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

@Controller()
export class StartCheckout {
  @Post()
  async startCheckout(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.orders_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(snippet));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const backorder = _parsed.data;
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
