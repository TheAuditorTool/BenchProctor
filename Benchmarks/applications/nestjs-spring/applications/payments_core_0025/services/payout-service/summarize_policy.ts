// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class SummarizePolicy {
  @Post("summarizePolicy")
  async summarizePolicy(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const headline = (await _cache.get("user_data")) || "";
    const formText = String(headline);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const ledger = formData.payload;
    const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!payloadKey) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const signedPayload = String(ledger);
    const payloadDot = signedPayload.lastIndexOf(".");
    const remittance = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
    const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(remittance).digest("base64url"));
    const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
    if (!remittance || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
