// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "bounce-handler", scope: Scope.DEFAULT })
export class BuildDelivery {
  @Post("buildDelivery")
  async buildDelivery(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const fields = new Map([["value", String(caption)]]);
    const bulletin = fields.get("value") ?? "";
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(bulletin);
    const payloadDot = signedPayload.lastIndexOf(".");
    const summary = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(summary).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!summary || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(summary);
    return { created: true };
  }
}
