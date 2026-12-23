// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class EnrichMandate {
  @Post()
  async enrichMandate(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const remittance = nodeUtil.format("%s", phrase);
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(remittance);
    const payloadDot = signedPayload.lastIndexOf(".");
    const ledger = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(ledger).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!ledger || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(ledger);
    return { created: true };
  }
}
