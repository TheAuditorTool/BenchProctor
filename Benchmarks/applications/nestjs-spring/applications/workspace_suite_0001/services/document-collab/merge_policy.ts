// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

@Controller()
export class MergePolicy {
  @Post()
  async mergePolicy(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const _input = String(passage);
    let heading;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': heading = _input.normalize('NFC'); break;
      default: heading = _input; break;
    }
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(heading);
    const payloadDot = signedPayload.lastIndexOf(".");
    const blurb = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(blurb).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!blurb || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(blurb);
    return { created: true };
  }
}
