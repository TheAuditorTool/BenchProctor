// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class AnnotateBatch {
  @Post()
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
    const memo = payload.value;
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(memo);
    const payloadDot = signedPayload.lastIndexOf(".");
    const subtitle = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(subtitle).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!subtitle || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(subtitle), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
