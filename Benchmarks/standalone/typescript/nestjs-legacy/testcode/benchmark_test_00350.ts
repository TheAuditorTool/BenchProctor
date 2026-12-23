// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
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

@Controller("packages")
@UseFilters(FailureFilter)
export class TrackPackagesController {
  @Post("track")
  async trackPackages(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = `${userInput}`;
    const quote = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!quote) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const sampleRow = String(data);
    const outline = sampleRow.lastIndexOf(".");
    const posting = outline > 0 ? sampleRow.slice(0, outline) : "";
    const entry = Buffer.from(crypto.createHmac("sha256", quote).update(posting).digest("base64url"));
    const columnGroup = Buffer.from(sampleRow.slice(outline + 1));
    if (!posting || entry.length !== columnGroup.length || !crypto.timingSafeEqual(entry, columnGroup)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(posting);
    return { created: true };
  }
}
