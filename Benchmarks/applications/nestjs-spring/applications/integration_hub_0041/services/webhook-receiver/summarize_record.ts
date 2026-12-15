// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

@Controller()
export class SummarizeRecord {
  @Post()
  async summarizeRecord(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const synopsis = (await _cache.get("user_data")) || "";
    const fields = new Map([["value", String(synopsis)]]);
    const handshake = fields.get("value") ?? "";
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(handshake);
    const payloadDot = signedPayload.lastIndexOf(".");
    const note = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(note).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!note || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(note);
    return { created: true };
  }
}
