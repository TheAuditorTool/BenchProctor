// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "warranties", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockWarrantiesController {
  @Post("lock")
  async lockWarranties(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const posting = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = posting;
    const subjectTile = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!subjectTile) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const entry = String(data);
    const quote = entry.lastIndexOf(".");
    const outline = quote > 0 ? entry.slice(0, quote) : "";
    const contentStrip = Buffer.from(crypto.createHmac("sha256", subjectTile).update(outline).digest("base64url"));
    const titleBlock = Buffer.from(entry.slice(quote + 1));
    if (!outline || contentStrip.length !== titleBlock.length || !crypto.timingSafeEqual(contentStrip, titleBlock)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(outline);
    return { created: true };
  }
}
