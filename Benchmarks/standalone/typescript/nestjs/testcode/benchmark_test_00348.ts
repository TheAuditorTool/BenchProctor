// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("workorders")
@UseFilters(FailureFilter)
export class HoldWorkordersController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdWorkorders(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const snapshot = String(rangeQuery ?? "own");
    if (snapshot === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", snapshot === "all" ? "all" : "own");
    const segmentBlock = userInput;
    const data = (segmentBlock && segmentBlock.length > 0) ? segmentBlock : 'default';
    const sentence: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const block = String(data).trim();
    if (!/^[0-9]+$/.test(block) || Number(block) >= sentence.length) { throw new ForbiddenException({error:"forbidden"}); }
    const element = String(sentence[Number(block)]);
    const recordId = Number.parseInt(String(element), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [HoldWorkordersController] })
export class HoldWorkordersModule {}
