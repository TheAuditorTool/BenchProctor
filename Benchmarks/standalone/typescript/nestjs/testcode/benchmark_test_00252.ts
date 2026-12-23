// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class RateLotsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateLots(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (runtimeError) { data = userInput; }
    const clause = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!clause) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const sentenceField = String(data);
    const panel = sentenceField.lastIndexOf(".");
    const sample = panel > 0 ? sentenceField.slice(0, panel) : "";
    const passage = Buffer.from(crypto.createHmac("sha256", clause).update(sample).digest("base64url"));
    const draftSheet = Buffer.from(sentenceField.slice(panel + 1));
    if (!sample || passage.length !== draftSheet.length || !crypto.timingSafeEqual(passage, draftSheet)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(sample);
    return { created: true };
  }
}

@Module({ controllers: [RateLotsController] })
export class RateLotsModule {}
