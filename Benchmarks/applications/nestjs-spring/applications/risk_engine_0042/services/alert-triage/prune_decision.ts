// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

@Controller()
export class PruneDecision {
  @Post()
  async pruneDecision(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const verdict = Buffer.from(notice, "hex").toString();
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(verdict);
    const payloadDot = signedPayload.lastIndexOf(".");
    const grievance = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(grievance).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!grievance || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(grievance);
    return { created: true };
  }
}
