// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class ExportBundle {
  @RequestMapping({ path: "stream-packager/exportBundle", method: RequestMethod.POST })
  async exportBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const note = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(note));
    const montage = chunks.join("");
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(montage);
    const payloadDot = signedPayload.lastIndexOf(".");
    const rendition = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(rendition).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!rendition || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(rendition);
    return { created: true };
  }
}
