// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class SubmitProductsController {
  @RequestMapping({ path: "products/submit", method: RequestMethod.POST })
  async submitProducts(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    class BookletBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const piece = new BookletBlock();
    piece.value = String(userInput);
    const snapshotPart = validateSync(piece);
    if (snapshotPart.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const snapshot = piece.value;
    req.app.locals.announcement = String(snapshot);
    return { created: true };
  }
}
