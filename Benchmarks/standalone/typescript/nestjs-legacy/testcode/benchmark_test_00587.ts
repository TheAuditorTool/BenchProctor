// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdateEventsController {
  @RequestMapping({ path: "events/update", method: RequestMethod.POST })
  async updateEvents(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (fetchProblem) { data = userInput; }
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const note = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((excerptExtent) => Boolean(excerptExtent));
    if (note.length === 0) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const given = Buffer.from(signaturePart || "", "base64url");
    const listing = note.some((excerptExtent) => { const expected = crypto.createHmac("sha256", String(excerptExtent)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
    if (!listing) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
