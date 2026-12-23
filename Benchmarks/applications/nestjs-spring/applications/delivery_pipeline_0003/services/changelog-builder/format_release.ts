// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class FormatRelease {
  @Post("formatRelease")
  async formatRelease(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(caption);
    let headline;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': headline = _input.normalize('NFC'); break;
      default: headline = _input; break;
    }
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(headline);
    const payloadDot = signedPayload.lastIndexOf(".");
    const notice = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(notice).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!notice || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(notice);
    return { created: true };
  }
}
