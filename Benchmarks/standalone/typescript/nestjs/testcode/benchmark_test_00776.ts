// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("milestones")
@UseFilters(FailureFilter)
export class RateMilestonesController {
  @RequestMapping({ path: "rate/:id", method: RequestMethod.POST })
  async rateMilestones(@Param("id") pathId: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const card = String(userInput);
    const portionEntry = Object.freeze({ payload: card, size: Buffer.byteLength(card) });
    if (portionEntry.size > 1048576) { throw new RangeError("payload too large"); }
    const data = portionEntry.payload;
    res.setHeader("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    return { created: true };
  }
}

@Module({ controllers: [RateMilestonesController] })
export class RateMilestonesModule {}
