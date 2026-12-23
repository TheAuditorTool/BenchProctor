// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class ShowRatingsController {
  @RequestMapping({ path: "ratings/show/:id", method: RequestMethod.POST })
  async showRatings(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const row = String(userInput).split(',').filter((fieldPiece) => fieldPiece.length > 0);
    const data = row.join(' ');
    const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
    return { fingerprint: Buffer.from(digest).toString("hex") };
  }
}
